# Hosting the CLOVER homepage

**Decision as of December 11, 2026.** AWS is the recommendation. The provider choice is still open. The requirement is that an agent can provision the site, deploy a release, manage DNS and HTTPS, and roll back from the command line. The owner already works with AWS.

The [homepage](static/index.html) is plain HTML with local assets. The whole draft is about 2 MB. Its largest file is the 1.56 MB *Package Delivery* demo. Ten thousand complete plays would transfer about 16 GB of video. At that scale, either provider should cost close to zero.

| | AWS | Cloudflare |
| --- | --- | --- |
| Setup and operation | Put `static/` in a private S3 bucket and serve it over HTTPS with CloudFront. Define infrastructure in CloudFormation and manage releases with the AWS CLI. The CLI can also select the CloudFront flat-rate plan. [AWS announcement](https://aws.amazon.com/about-aws/whats-new/2026/09/cloudfront-flat-rate-pricing-plans-api/) | Deploy the directory with Workers Static Assets. Cloudflare maintains `cf`, its official CLI for deployments, DNS, and account settings. Version 1.0 became generally available on December 8, 2026. A scoped API token supports unattended use. [CLI release](https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/) · [Authentication](https://developers.cloudflare.com/cf/get-started/) |
| Price | The $0/month CloudFront plan includes 100 GB of delivery and 1 million requests per month, plus credits for 5 GB of S3 Standard storage. S3 operations can still incur small charges. [CloudFront pricing](https://aws.amazon.com/cloudfront/pricing/) | Requests served directly as static assets are free and unlimited. Requests that invoke Worker code are metered under the Workers plan. [Static asset billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) |
| Homepage video | S3 and CloudFront support byte-range requests directly. A browser can fetch the part of the MP4 it needs when a viewer seeks. [CloudFront range requests](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/RangeGETs.html) | Static Assets returns the whole file for a range request. Cloudflare documents a Worker handler for clients such as Safari that need partial responses. This adds work for the main feature of this draft. [Range limitations](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/#range-requests) |

## Pick up on another machine

1. Open `eroche/cloverai_website`, run `git lfs pull` to get the real video and poster, then run `make start`. The default preview is `http://127.0.0.1:4173/`. [Repo instructions](README.md)
2. Check `aws --version` on that machine. The previous machine had AWS CLI 2.0.19, which predates the flat-rate plan commands. Identify the authoritative DNS provider with `dig +short NS clover.ai` and confirm API access to that zone. Production DNS access is still an open question.
3. If AWS is selected, deploy first to the assigned CloudFront hostname. Check playback and seeking in Safari, and confirm that a byte-range request returns `206 Partial Content`. Before switching `www.clover.ai`, decide how to serve `/programming-language`, `/about-us`, `/services`, and `/contact`. The draft menu points to those paths on the live domain, and the draft only contains the homepage.
