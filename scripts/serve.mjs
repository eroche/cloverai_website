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
  response.writeHead(200, {
    "Content-Type": mimeTypes[extension] || "application/octet-stream",
  });
  createReadStream(target).pipe(response);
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
