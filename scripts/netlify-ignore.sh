#!/bin/sh
# Netlify's ignore command (netlify.toml): exit 0 skips the build, exit 1 builds.
# Each production deploy costs 15 of the free plan's 300 monthly credits, and the site is paused when
# they run out, so only a commit that changes what visitors see is deployed.
# A git error (e.g. no parent in a shallow clone) exits 128, matches neither test, and builds.
ref=${COMMIT_REF:-HEAD}

# English content: the Translate Action deploys it once, by its draft commit or the build hook
# (which this command cannot cancel), so building the push too would deploy it twice.
git diff --quiet "$ref^" "$ref" -- src/content/en/
[ $? -eq 1 ] && exit 0

# Docs, CI, tests and scripts change nothing on the site.
git diff --quiet "$ref^" "$ref" -- src static package.json package-lock.json vite.config.ts netlify.toml ':!*.test.ts'
[ $? -eq 0 ] && exit 0

exit 1
