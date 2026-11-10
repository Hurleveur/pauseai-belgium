#!/bin/sh
# Builds flyer.pdf (A5, front then back) and PNG previews from flyer.html.
set -eu
cd "$(dirname "$0")"
profile=$(mktemp -d)
chromium --headless --disable-gpu --no-sandbox --user-data-dir="$profile" --no-pdf-header-footer \
	--print-to-pdf=flyer.pdf "file://$PWD/flyer.html" 2>/dev/null
rm -rf "$profile"
pdftoppm -png -r 150 flyer.pdf preview
pdfinfo flyer.pdf | grep -E 'Pages|Page size'
