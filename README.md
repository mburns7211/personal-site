# Personal Website
### *By Matt Burns*

Source for https://mburnsdev.com: a React frontend plus a small API that serves the photography page.

## Requirements
* npm
* react
* python
* AWS CLI and AWS SAM CLI (for deploying)

## Layout
* `frontend/`: React app (Create React App)
* `backend/`: SAM stack `personal-backend`, an API Gateway and Lambda (`S3PhotoApiFunction`) that returns presigned URLs for the photos in `mjburns-processed-photos`
* Photos are watermarked by the separate [photo-processing](https://github.com/mburns7211/photo-processing) stack, which uses [multiwatermark](https://github.com/mburns7211/multiwatermark) as a Lambda layer

## Infrastructure (us-east-1)
* **CloudFront** distribution `E1A25SWWWXX518` (`dm1hlj6bo9r0q.cloudfront.net`)
    * aliases `mburnsdev.com` and `www.mburnsdev.com`
    * ACM certificate covering both names, TLS 1.2+, HTTP redirects to HTTPS
    * origin is the `mburnsdev.com` bucket through Origin Access Control (`E25KQ68WY081NS`)
    * default root object `index.html`; 403/404 return `/index.html` with status 200 so React Router routes work
    * price class 100 (North America and Europe edges)
* **S3 bucket `mburnsdev.com`**: private, block public access on, readable only by the CloudFront distribution (bucket policy with `AWS:SourceArn` condition). Server access logs go to `logs.mburnsdev.com`.
* **S3 bucket `www.mburnsdev.com`**: unused legacy redirect bucket (www is served by CloudFront)
* **S3 bucket `logs.mburnsdev.com`**: access logs, expired after 90 days by a lifecycle rule
* **Route 53**: domain `mburnsdev.com` registered with auto-renew. Hosted zone A/AAAA alias records for the apex and `www` point to CloudFront, plus the ACM DNS validation CNAMEs (keep these so the certificate keeps renewing).
* Account-level S3 Block Public Access is on.

### Infrastructure as files (`infra/`)
The live AWS configuration above is stored in `infra/config/` and is the source of truth.
* `./infra/check.sh`: compares live AWS with git and exits 1 on drift
* `./infra/apply.sh`: pushes `infra/config/` to AWS (safe to re-run; only updates CloudFront when it changed)
* `./infra/snapshot.sh`: writes the live configuration into `infra/config/`; use it after a console change, then commit

Resource IDs live in `infra/settings.sh`.

## Deployment
### Front End
From `frontend/`:
```
npm run deploy
```
This builds the app, syncs `build/` to the bucket (removing old files), and invalidates the CloudFront cache so visitors get the new version right away.

### Back End (photo API)
From `backend/`:
```
sam build && sam deploy --guided
```
`samconfig.toml` is git-ignored. The first `sam deploy` recreates the SAM managed artifacts bucket if it doesn't exist.
