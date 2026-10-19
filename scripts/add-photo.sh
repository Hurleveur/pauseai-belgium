#!/bin/sh
# Add a photo to the site: strip metadata (location, camera), cap at 1600 px, progressive JPEG.
# Usage: scripts/add-photo.sh <source image> <name-without-extension>
# Writes static/images/<name>.jpg. Check consent of people shown before publishing.
set -eu
magick "$1" -strip -resize '1600x1600>' -quality 80 -sampling-factor 4:2:0 -interlace JPEG "static/images/$2.jpg"
