#!/usr/bin/env bash
set -euo pipefail

# The Jenkins pipeline passes the output folder and the base URL the site is
# served at: production's, or the preview's on a pull request. The published
# APM policies name the marketplace files under that URL.
export REGISTRY_SITE_URL="${2:-}"

npm run ci:build
