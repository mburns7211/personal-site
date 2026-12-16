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
