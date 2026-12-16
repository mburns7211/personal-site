#!/usr/bin/env bash
# Write the live AWS configuration for the site into a directory (default: infra/config).
# Used by check.sh to detect drift, and to record changes made outside git.
set -euo pipefail
cd "$(dirname "$0")"
source ./settings.sh
OUT=${1:-config}
mkdir -p "$OUT"
# Pretty-print JSON with sorted keys. Function associations are sorted by event type,
# because CloudFront does not return them in a fixed order.
j() { python3 -c '
import json, sys
def norm(x):
    if isinstance(x, dict):
        x = {k: norm(v) for k, v in x.items()}
        fa = x.get("FunctionAssociations")
        if isinstance(fa, dict) and isinstance(fa.get("Items"), list):
            fa["Items"].sort(key=lambda i: (i.get("EventType", ""), i.get("FunctionARN", "")))
        return x
    if isinstance(x, list):
        return [norm(v) for v in x]
    return x
print(json.dumps(norm(json.load(sys.stdin)), indent=2, sort_keys=True))'; }

# CloudFront distribution + origin access control
aws cloudfront get-distribution-config --id "$DISTRIBUTION_ID" --query DistributionConfig --output json | j > "$OUT/cloudfront-distribution.json"
aws cloudfront get-origin-access-control-config --id "$OAC_ID" --query OriginAccessControlConfig --output json | j > "$OUT/cloudfront-oac.json"

# CloudFront cache policy + functions for /photos/* (function code is the LIVE stage)
aws cloudfront get-cache-policy-config --id "$PHOTOS_CACHE_POLICY_ID" --query CachePolicyConfig --output json | j > "$OUT/cloudfront-cache-policy-photos.json"
for f in "${CF_FUNCTIONS[@]}"; do
  aws cloudfront describe-function --name "$f" --stage LIVE --query FunctionSummary.FunctionConfig --output json | j > "$OUT/cloudfront-function-$f.json"
  aws cloudfront get-function --name "$f" --stage LIVE "$OUT/cloudfront-function-$f.js" >/dev/null
done

# Photos bucket policy (CloudFront OAC read access only)
aws s3api get-bucket-policy --bucket "$PHOTOS_BUCKET" --query Policy --output text | j > "$OUT/photos-bucket-policy.json"

# Site bucket
aws s3api get-bucket-policy --bucket "$SITE_BUCKET" --query Policy --output text | j > "$OUT/site-bucket-policy.json"
aws s3api get-bucket-logging --bucket "$SITE_BUCKET" --query LoggingEnabled --output json | j > "$OUT/site-bucket-logging.json"
aws s3api get-bucket-lifecycle-configuration --bucket "$LOG_BUCKET" --output json | j > "$OUT/log-bucket-lifecycle.json"
aws s3api get-bucket-website --bucket "$WWW_BUCKET" --output json | j > "$OUT/www-bucket-website.json"

# Public access block: account level and every bucket the site uses
{
  echo "{"
  printf '  "account": %s' "$(aws s3control get-public-access-block --account-id "$ACCOUNT_ID" --query PublicAccessBlockConfiguration --output json)"
  for b in "${ALL_BUCKETS[@]}"; do
    printf ',\n  "%s": %s' "$b" "$(aws s3api get-public-access-block --bucket "$b" --query PublicAccessBlockConfiguration --output json)"
  done
  echo; echo "}"
} | j > "$OUT/public-access-block.json"

# DNS records (everything except the zone's own NS/SOA)
aws route53 list-resource-record-sets --hosted-zone-id "$HOSTED_ZONE_ID" \
  --query "ResourceRecordSets[?Type!='NS' && Type!='SOA']" --output json | j > "$OUT/route53-records.json"

# Certificate (read-only: ACM certs are requested, not applied)
aws acm describe-certificate --region us-east-1 --certificate-arn "$CERT_ARN" \
  --query 'Certificate.{Domain:DomainName,SANs:SubjectAlternativeNames,Validation:ValidationMethod,RenewalEligibility:RenewalEligibility}' --output json | j > "$OUT/acm-certificate.json"

# Log retention for the photo API / processing functions
{
  echo "{"; first=1
  for g in "${LOG_GROUPS[@]}"; do
    [ $first = 1 ] || printf ',\n'; first=0
    printf '  "%s": %s' "$g" "$(aws logs describe-log-groups --log-group-name-prefix "$g" --query "logGroups[?logGroupName=='$g'].retentionInDays | [0]" --output json)"
  done
  echo; echo "}"
} | j > "$OUT/log-retention.json"

echo "Snapshot written to $(pwd)/$OUT"
