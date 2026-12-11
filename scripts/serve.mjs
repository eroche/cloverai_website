import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const args = process.argv.slice(2);
const rootArg = getArgValue(args, "--root") || ".";
const host = getArgValue(args, "--host") || "127.0.0.1";
const port = Number(getArgValue(args, "--port") || "4173");
const serveRoot = path.resolve(projectRoot, rootArg);

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

const server = createServer(async (request, response) => {
  const requestUrl = new URL(request.url || "/", `http://${host}:${port}`);
  const pathname = decodeURIComponent(requestUrl.pathname);
  const target = await resolveTarget(pathname);

  if (!target || !target.startsWith(serveRoot)) {
    response.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8",
    });
    response.end("Not found");
    return;
  }

  const extension = path.extname(target);
  const headers = { "Content-Type": mimeTypes[extension] || "application/octet-stream" };
  let range;

  if (extension === ".mp4") {
    const { size } = await stat(target);
    headers["Accept-Ranges"] = "bytes";
    headers["Content-Length"] = size;

    // Video players request individual byte ranges to load metadata and seek.
    const match = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.range || "");
    if (request.method === "GET" && match && (match[1] || match[2])) {
      const [, first, last] = match;
      const start = first ? Number(first) : Math.max(0, size - Number(last));
      const end = first && last ? Math.min(Number(last), size - 1) : size - 1;
      if (start > end) {
        response.writeHead(416, { "Content-Range": `bytes */${size}`, "Content-Length": 0 });
        response.end();
        return;
      }
      range = { start, end };
      headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
      headers["Content-Length"] = end - start + 1;
    }
  }

  response.writeHead(range ? 206 : 200, headers);
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(target, range).pipe(response);
});

server.listen(port, host, () => {
  process.stdout.write(`Static site running at http://${host}:${port}\n`);
});

function getArgValue(argv, name) {
  const index = argv.indexOf(name);
  return index >= 0 ? argv[index + 1] : null;
}

async function resolveTarget(pathname) {
  const normalizedPath = pathname === "/" ? "/index.html" : pathname;
  const directPath = path.resolve(serveRoot, `.${normalizedPath}`);

  if (await isFile(directPath)) {
    return directPath;
  }

  const directoryIndexPath = path.resolve(serveRoot, `.${pathname}`, "index.html");

  if (await isFile(directoryIndexPath)) {
    return directoryIndexPath;
  }

  return null;
}

async function isFile(filePath) {
  if (!existsSync(filePath)) {
    return false;
  }

  const fileStats = await stat(filePath);
  return fileStats.isFile();
}
