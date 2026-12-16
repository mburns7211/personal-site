# Personal Website
### *By Matt Burns*

Source for https://mburnsdev.com: a static Astro site plus a small API that serves the photography page.

## Requirements
* Node.js 20.19+, 22.13+ or 24+ (LTS recommended) and npm
* python
* AWS CLI and AWS SAM CLI (for deploying)

## Layout
* `frontend/`: static site (Astro); see `frontend/README.md` for local development
* `backend/`: SAM stack `personal-backend`, an API Gateway and Lambda (`S3PhotoApiFunction`) that lists the photos in `mjburns-processed-photos` and returns their CloudFront URLs
* Photos are watermarked by the separate [photo-processing](https://github.com/mburns7211/photo-processing) stack, which uses [multiwatermark](https://github.com/mburns7211/multiwatermark) as a Lambda layer

## Infrastructure (us-east-1)
* **CloudFront** distribution `E1A25SWWWXX518` (`dm1hlj6bo9r0q.cloudfront.net`)
    * aliases `mburnsdev.com` and `www.mburnsdev.com`
    * ACM certificate covering both names, TLS 1.2+, HTTP redirects to HTTPS
    * origin is the `mburnsdev.com` bucket through Origin Access Control (`E25KQ68WY081NS`)
    * default root object `index.html`. CloudFront Function `mburnsdev-site-index` (viewer request, default behavior) maps clean page URLs to their files: `/skills` and `/skills/` are fetched as `/skills/index.html`; paths with a file extension are left alone
    * 403/404 from the origin return `/404.html` with status 404 (the private bucket answers 403 for keys that don't exist)
    * price class 100 (North America and Europe edges)
    * cache behavior `/photos/*` serves the photos: second origin `mjburns-processed-photos` through the same OAC. CloudFront Function `mburnsdev-photos-path` (viewer request) strips the `/photos` prefix because keys sit at the bucket root; `mburnsdev-photos-headers` (viewer response) sets `Content-Type: image/jpeg` (older objects are stored as `binary/octet-stream`; new ones and all `web/` copies are stored as `image/jpeg`) and `Cache-Control: public, max-age=604800, immutable`. Cache policy `mburnsdev-photos-long` keeps photos at the edge for a year. Because the viewer-request function runs before caching, photos are cached under the stripped path: to drop a photo from the cache invalidate `/<key>`, `/web/<key>` and `/thumb/<key>`, not `/photos/...` (which matches nothing). `/*` clears everything.
* **S3 bucket `mburnsdev.com`**: private, block public access on, readable only by the CloudFront distribution (bucket policy with `AWS:SourceArn` condition). Server access logs go to `logs.mburnsdev.com`.
* **S3 bucket `mjburns-processed-photos`** (created by the `photo-processing` stack): full-size watermarked photos at the bucket root, plus a web-sized copy of each under `web/<same key>` (long edge 1600 px, progressive JPEG q82, ~320 KB on average vs ~1.5 MB for the full size) and a grid thumbnail under `thumb/<same key>` (long edge 480 px, q72, ~22 KB). The photo-processing Lambda writes all three; its `scripts/backfill_web_versions.py` fills in missing `web/` and `thumb/` copies. To take a photo off the site, delete all three from this bucket (the original stays in the private `mjburns-raw-photos`) and invalidate `/<key>`, `/web/<key>` and `/thumb/<key>` (see the cache note above). Private, block public access on, not listable from outside. Its bucket policy (managed here, not in that stack) lets only this distribution `s3:GetObject`.
* **Photo API** (SAM stack `personal-backend`, `backend/`): `GET /Prod/get-s3-photos` lists the photos bucket once and returns `[{name, url, thumb, original}]` for every key not under `web/` or `thumb/`: `url = https://mburnsdev.com/photos/web/<key>` (the web-sized copy; falls back to the full-size URL if the copy doesn't exist yet), `thumb = https://mburnsdev.com/photos/thumb/<key>` (the grid thumbnail; falls back to `url`) and `original = https://mburnsdev.com/photos/<key>` (full size, linked from the page as "View full size"). Python 3.13, 512 MB; the listing is cached in the warm Lambda for 60 s and the response carries `Cache-Control: max-age=300`.
* **S3 bucket `www.mburnsdev.com`**: unused legacy redirect bucket (www is served by CloudFront)
* **S3 bucket `logs.mburnsdev.com`**: access logs, expired after 90 days by a lifecycle rule
* **Route 53**: domain `mburnsdev.com` registered with auto-renew. Hosted zone A/AAAA alias records for the apex and `www` point to CloudFront, plus the ACM DNS validation CNAMEs (keep these so the certificate keeps renewing).
* Account-level S3 Block Public Access is on.

### Infrastructure as files (`infra/`)
The live AWS configuration above is stored in `infra/config/` and is the source of truth.
* `./infra/check.sh`: compares live AWS with git and exits 1 on drift
* `./infra/apply.sh`: pushes `infra/config/` to AWS (safe to re-run; only updates CloudFront when it changed)
* `./infra/snapshot.sh`: writes the live configuration into `infra/config/`; use it after a console change, then commit

Resource IDs live in `infra/settings.sh`. The CloudFront Functions' code is in `infra/config/cloudfront-function-*.js`; `apply.sh` updates and publishes a function only when its code or config changed, before updating the distribution. The photo API is deployed with SAM, not these scripts.

## Deployment
### Front End
From `frontend/`:
```
npm run deploy
```
This builds the site with Astro (`npm run build`, output in `build/`), syncs `build/` to the bucket (removing old files; hashed files under `_astro/` get a one-year cache header), and invalidates the CloudFront cache so visitors get the new version right away.

### Back End (photo API)
From `backend/`:
```
sam deploy --guided   # first time on a machine (writes samconfig.toml); afterwards: sam deploy --resolve-s3
```
(No `sam build` is needed: the function has no dependencies beyond boto3 from the runtime.)
`samconfig.toml` is git-ignored. The first `sam deploy` recreates the SAM managed artifacts bucket if it doesn't exist.
