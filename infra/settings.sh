# Identifiers for the site's AWS resources (us-east-1, account 911167921393).
ACCOUNT_ID=911167921393
DISTRIBUTION_ID=E1A25SWWWXX518
OAC_ID=E25KQ68WY081NS
HOSTED_ZONE_ID=Z1025293QLRK1CSUT3N3
CERT_ARN=arn:aws:acm:us-east-1:911167921393:certificate/8d5a1c6c-2449-4e5f-9d0c-d9a9d835133d
SITE_BUCKET=mburnsdev.com
WWW_BUCKET=www.mburnsdev.com
LOG_BUCKET=logs.mburnsdev.com
# Photos: served by the distribution under /photos/* from this bucket (created by the photo-processing stack)
PHOTOS_BUCKET=mjburns-processed-photos
PHOTOS_CACHE_POLICY_ID=55e749c2-d9f1-430d-a61e-728924393313
CF_FUNCTIONS=(mburnsdev-photos-path mburnsdev-photos-headers mburnsdev-site-index)
ALL_BUCKETS=(mburnsdev.com www.mburnsdev.com logs.mburnsdev.com mjburns-raw-photos mjburns-processed-photos)
LOG_GROUPS=(/aws/lambda/S3PhotoApiFunction /aws/lambda/PhotoProcessingFunction)
export AWS_DEFAULT_REGION=us-east-1
