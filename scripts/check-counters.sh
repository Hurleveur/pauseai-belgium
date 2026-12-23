#!/usr/bin/env bash
# Checks the PHP counters (static/api) against the built site in PHP's official Apache image, as OVH runs them.
# Needs Docker and a fresh `npm run build`. Usage: scripts/check-counters.sh
set -euo pipefail
cd "$(dirname "$0")/.."
site=$(mktemp -d)
trap 'docker rm -f pauseai-counters >/dev/null 2>&1; rm -rf "$site"' EXIT
cp -r build/. "$site" && chmod -R a+rX "$site" && chmod 777 "$site/api/data"
# Port 9443: the site's .htaccess sends any port containing "80" to https.
docker run -d --name pauseai-counters -p 127.0.0.1:9443:9443 -v "$site":/var/www/html php:8.3-apache bash -c '
	a2enmod rewrite headers >/dev/null
	sed -i "s/AllowOverride None/AllowOverride All/" /etc/apache2/apache2.conf
	sed -i "s/Listen 80$/Listen 9443/" /etc/apache2/ports.conf
	sed -i "s/:80>/:9443>/" /etc/apache2/sites-enabled/000-default.conf
	exec apache2-foreground' >/dev/null
url=http://127.0.0.1:9443
for _ in $(seq 50); do curl -sf -o /dev/null "$url/en/" && break; sleep 0.2; done

failed=0
expect() { # expect <status> <label> <curl args...>
	local got
	got=$(curl -s -o /dev/null -w '%{http_code}' "${@:3}")
	if [ "$got" = "$1" ]; then echo "ok   $2 ($got)"; else echo "FAIL $2: got $got, want $1"; failed=1; fi
}
expect 405 'GET view.php' "$url/api/view.php"
expect 204 'a page view' -d path=/en/ -d entry=instagram.com -d device=phone "$url/api/view.php"
expect 400 'a page the site lacks' -d path=/en/nope/ "$url/api/view.php"
expect 400 'a path with dots' -d path=/en/../ "$url/api/view.php"
expect 400 'a bad source' -d path=/en/ --data-urlencode 'entry=a b' "$url/api/view.php"
expect 400 'a bad device' -d path=/en/ -d device=tv "$url/api/view.php"
expect 204 'an email click' -d action=open -d type=mep -d lang=en "$url/api/click.php"
expect 400 'a bad email click' -d action=x -d type=mep -d lang=en "$url/api/click.php"
expect 403 'the shared PHP' "$url/api/data/count.php"
expect 403 'the counts file' "$url/api/data/views.json"
expect 403 'the lock file' "$url/api/data/views.lock"
seq 30 | xargs -P 15 -I{} curl -s -o /dev/null -d path=/nl/ "$url/api/view.php"
totals=$(curl -s "$url/api/views.php")
python3 -c '
import json, sys
d = json.loads(sys.argv[1])
assert d["total"]["pages"] == {"/en/": 1, "/nl/": 30}, d["total"]
assert d["total"]["sources"] == {"instagram.com": 1} and d["total"]["devices"] == {"phone": 1}, d["total"]
print("ok   totals, 30 simultaneous views all counted")' "$totals" || failed=1
exit $failed
