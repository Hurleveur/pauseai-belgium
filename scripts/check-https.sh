#!/usr/bin/env bash
# Checks that pauseai.be and www.pauseai.be serve a certificate browsers accept.
# Usage: scripts/check-https.sh [--wait]   (--wait retries every 5 minutes until both pass, then notifies)
set -u
hosts=(pauseai.be www.pauseai.be)

check() {
  local failed=0 h out
  for h in "${hosts[@]}"; do
    # curl verifies the certificate chain and name; any problem fails the request.
    if out=$(curl -sS -o /dev/null -w '%{http_code}' --max-time 20 "https://$h/" 2>&1); then
      echo "ok    https://$h/ (HTTP $out)"
    else
      echo "fail  https://$h/: ${out%%$'\n'*}"
      failed=1
    fi
  done
  return $failed
}

if [ "${1:-}" != "--wait" ]; then
  check
  exit
fi
until check; do
  echo "retrying in 5 minutes"
  sleep 300
done
command -v notify-send >/dev/null && notify-send "pauseai.be" "HTTPS certificate is live"
