import json
import os
import time
from urllib.parse import quote

import boto3

# Created once per container so warm invocations reuse the connection.
s3 = boto3.client("s3")

BUCKET_NAME = os.environ.get("S3_BUCKET_NAME", "mjburns-processed-photos")
# Photos are served by CloudFront (path /photos/* -> the photos bucket via OAC),
# so the API only lists keys; no presigning needed.
# Each photo <key> at the bucket root has a web-sized copy at web/<key> and a grid
# thumbnail at thumb/<key> (made by the photo-processing stack). `url` points at the
# web copy, `thumb` at the thumbnail and `original` at the full-size file; each falls
# back to the full-size file if its copy doesn't exist yet.
WEB_PREFIX = "web/"
THUMB_PREFIX = "thumb/"
PHOTO_BASE_URL = os.environ.get("PHOTO_BASE_URL", "https://mburnsdev.com/photos")

# Warm containers reuse the listing for a minute instead of calling S3 each time.
CACHE_SECONDS = 60
_cache = {"body": None, "at": 0.0}

HEADERS = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "public, max-age=300",
}


def lambda_handler(event, context):
    if _cache["body"] is not None and time.time() - _cache["at"] < CACHE_SECONDS:
        return {"statusCode": 200, "headers": HEADERS, "body": _cache["body"]}
    try:
        # One listing of the whole bucket covers the originals and their web/ and thumb/ copies.
        keys = []
        for page in s3.get_paginator("list_objects_v2").paginate(Bucket=BUCKET_NAME):
            keys.extend(item["Key"] for item in page.get("Contents", []))
        key_set = set(keys)

        def copy_url(prefix, key, fallback):
            return f"{PHOTO_BASE_URL}/{prefix}{quote(key)}" if prefix + key in key_set else fallback

        photos = []
        for key in keys:
            if key.startswith((WEB_PREFIX, THUMB_PREFIX)) or key.endswith("/"):
                continue
            original = f"{PHOTO_BASE_URL}/{quote(key)}"
            url = copy_url(WEB_PREFIX, key, original)
            photos.append({"url": url, "thumb": copy_url(THUMB_PREFIX, key, url), "name": key, "original": original})

        body = json.dumps(photos)
        _cache.update(body=body, at=time.time())
        return {"statusCode": 200, "headers": HEADERS, "body": body}

    except Exception as e:
        print(f"Error listing photos: {e}")
        return {
            "statusCode": 500,
            "headers": {"Content-Type": "application/json", "Access-Control-Allow-Origin": "*"},
            "body": json.dumps({"error": "Failed to fetch images from S3."}),
        }
