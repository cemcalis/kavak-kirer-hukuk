#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
root="$PWD"
staging="$(mktemp -d "${TMPDIR:-/tmp}/kavak-review-build.XXXXXXXX")"
trap 'rm -rf "$staging"' EXIT HUP INT TERM

mkdir "$staging/web"
rsync -a --exclude=node_modules --exclude=.next --exclude=out --exclude='*.tsbuildinfo' \
  --exclude=yerel-belge web/ "$staging/web/"
cp -R content "$staging/content"
ln -s "$root/web/node_modules" "$staging/web/node_modules"
unset API_INTERNAL_URL
SITE_REVIEW=true SITE_PUBLIC=false ENABLE_LOCAL_DOCUMENTS=false ENABLE_FAQ=true NEXT_TELEMETRY_DISABLED=1 \
  npm --prefix "$staging/web" run build -- --webpack

mkdir -p "$staging/web/out/api"
printf '%s\n' '{"status":"ok"}' > "$staging/web/out/api/health.json"
cp content/office.json "$staging/web/out/api/office.json"
cp content/faq.json "$staging/web/out/api/faq.json"
printf '%s\n' 'User-agent: *' 'Disallow: /' > "$staging/web/out/robots.txt"
mkdir -p out
rsync -a --delete "$staging/web/out/" out/
