#!/usr/bin/env bash
# Push the configuration in infra/config to AWS. Safe to re-run.
# The ACM certificate is not created here; it is referenced by the distribution config.
set -euo pipefail
cd "$(dirname "$0")"
source ./settings.sh
C=config
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT

echo "S3: public access block"
PAB_ACCOUNT=$(python3 -c 'import json;print(json.dumps(json.load(open("'$C'/public-access-block.json"))["account"]))')
aws s3control put-public-access-block --account-id "$ACCOUNT_ID" --public-access-block-configuration "$PAB_ACCOUNT"
for b in "${ALL_BUCKETS[@]}"; do
  aws s3api put-public-access-block --bucket "$b" --public-access-block-configuration \
    "$(python3 -c 'import json,sys;print(json.dumps(json.load(open("'$C'/public-access-block.json"))[sys.argv[1]]))' "$b")"
done

echo "S3: site bucket policy, logging, log lifecycle, www redirect"
aws s3api put-bucket-policy --bucket "$SITE_BUCKET" --policy "file://$C/site-bucket-policy.json"
aws s3api put-bucket-logging --bucket "$SITE_BUCKET" --bucket-logging-status \
  "$(python3 -c 'import json;print(json.dumps({"LoggingEnabled":json.load(open("'$C'/site-bucket-logging.json"))}))')"
aws s3api put-bucket-lifecycle-configuration --bucket "$LOG_BUCKET" --lifecycle-configuration "file://$C/log-bucket-lifecycle.json"
aws s3api put-bucket-website --bucket "$WWW_BUCKET" --website-configuration "file://$C/www-bucket-website.json"

echo "S3: photos bucket policy"
aws s3api put-bucket-policy --bucket "$PHOTOS_BUCKET" --policy "file://$C/photos-bucket-policy.json"

echo "CloudFront: functions (create/update + publish only if changed)"
for f in "${CF_FUNCTIONS[@]}"; do
  CFG=$(python3 -c 'import json,sys;print(json.dumps(json.load(open(sys.argv[1]))))' "$C/cloudfront-function-$f.json")
  if ! aws cloudfront describe-function --name "$f" >/dev/null 2>&1; then
    aws cloudfront create-function --name "$f" --function-config "$CFG" --function-code "fileb://$C/cloudfront-function-$f.js" >/dev/null
  else
    aws cloudfront get-function --name "$f" --stage LIVE "$TMP/$f.js" >/dev/null
    aws cloudfront describe-function --name "$f" --stage LIVE --query FunctionSummary.FunctionConfig --output json > "$TMP/$f.json"
    if cmp -s "$TMP/$f.js" "$C/cloudfront-function-$f.js" && \
       python3 -c 'import json,sys;sys.exit(json.load(open(sys.argv[1]))!=json.load(open(sys.argv[2])))' "$TMP/$f.json" "$C/cloudfront-function-$f.json"; then
      echo "  $f unchanged"; continue
    fi
    aws cloudfront update-function --name "$f" --if-match "$(aws cloudfront describe-function --name "$f" --query ETag --output text)" \
      --function-config "$CFG" --function-code "fileb://$C/cloudfront-function-$f.js" >/dev/null
  fi
  aws cloudfront publish-function --name "$f" --if-match "$(aws cloudfront describe-function --name "$f" --query ETag --output text)" >/dev/null
  echo "  $f published"
done

echo "CloudFront: photos cache policy (only if changed)"
aws cloudfront get-cache-policy-config --id "$PHOTOS_CACHE_POLICY_ID" --output json > "$TMP/cp.json"
if ! python3 -c 'import json,sys;sys.exit(json.load(open(sys.argv[1]))["CachePolicyConfig"]!=json.load(open(sys.argv[2])))' "$TMP/cp.json" "$C/cloudfront-cache-policy-photos.json"; then
  aws cloudfront update-cache-policy --id "$PHOTOS_CACHE_POLICY_ID" --if-match "$(python3 -c 'import json;print(json.load(open("'$TMP'/cp.json"))["ETag"])')" \
    --cache-policy-config "file://$C/cloudfront-cache-policy-photos.json" >/dev/null
fi

echo "CloudFront: origin access control + distribution (only if changed)"
OAC_ETAG=$(aws cloudfront get-origin-access-control --id "$OAC_ID" --query ETag --output text)
aws cloudfront get-origin-access-control-config --id "$OAC_ID" --query OriginAccessControlConfig --output json > "$TMP/oac.json"
if ! python3 -c 'import json,sys;sys.exit(json.load(open(sys.argv[1]))!=json.load(open(sys.argv[2])))' "$TMP/oac.json" "$C/cloudfront-oac.json"; then
  aws cloudfront update-origin-access-control --id "$OAC_ID" --if-match "$OAC_ETAG" --origin-access-control-config "file://$C/cloudfront-oac.json" >/dev/null
fi
aws cloudfront get-distribution-config --id "$DISTRIBUTION_ID" --output json > "$TMP/dist.json"
if python3 -c 'import json,sys;sys.exit(json.load(open(sys.argv[1]))["DistributionConfig"]!=json.load(open(sys.argv[2])))' "$TMP/dist.json" "$C/cloudfront-distribution.json"; then
  echo "  distribution unchanged"
else
  ETAG=$(python3 -c 'import json;print(json.load(open("'$TMP'/dist.json"))["ETag"])')
  aws cloudfront update-distribution --id "$DISTRIBUTION_ID" --if-match "$ETAG" --distribution-config "file://$C/cloudfront-distribution.json" >/dev/null
  echo "  distribution updating; waiting for deployment"
  aws cloudfront wait distribution-deployed --id "$DISTRIBUTION_ID"
fi

echo "Route 53: upsert records"
python3 -c 'import json;print(json.dumps({"Changes":[{"Action":"UPSERT","ResourceRecordSet":r} for r in json.load(open("'$C'/route53-records.json"))]}))' > "$TMP/dns.json"
aws route53 change-resource-record-sets --hosted-zone-id "$HOSTED_ZONE_ID" --change-batch "file://$TMP/dns.json" >/dev/null

echo "CloudWatch Logs: retention"
python3 -c 'import json;[print(g,d) for g,d in json.load(open("'$C'/log-retention.json")).items() if d]' |
  while read -r g d; do aws logs put-retention-policy --log-group-name "$g" --retention-in-days "$d"; done

echo "Done. Run ./check.sh to confirm no drift."
