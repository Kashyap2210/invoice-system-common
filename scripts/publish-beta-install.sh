#!/usr/bin/env bash
#
# publish-beta-install.sh
# Publishes a beta version of @mody-park-cha-raja/finance_common to npm,
# then installs that exact version in the frontend, backend, and mobile
# repositories. Waiting for registry propagation is now handled by the
# postpublish hook in package.json.
#
# Usage:
#   npm run publish:beta:install   (run from common/)
#   ./scripts/publish-beta-install.sh
#
set -euo pipefail

# ---------------------------------------------------------------------------
# CONFIG — paths relative to common/ (the directory this script lives in)
# ---------------------------------------------------------------------------
COMMON_PACKAGE_NAME="invoice-system-common"
FRONTEND_DIR="../invoice-system-ui"
BACKEND_DIR="../invoice-system-harsh-furnitures"
# MOBILE_DIR="../mob"

# ---------------------------------------------------------------------------
# HELPERS
# ---------------------------------------------------------------------------
log()  { echo -e "\n\033[1;36m==> $1\033[0m"; }
fail() { echo -e "\033[1;31mERROR: $1\033[0m" >&2; exit 1; }

require_clean_git() {
  local dir="$1"
  if [[ -n "$(git -C "$dir" status --porcelain)" ]]; then
    fail "Uncommitted changes in $dir — commit or stash before running this script."
  fi
}

# ---------------------------------------------------------------------------
# Preflight
# ---------------------------------------------------------------------------
for dir in "$FRONTEND_DIR" "$BACKEND_DIR" "$MOBILE_DIR"; do
  [[ -d "$dir" ]] || fail "Directory not found: $dir (check CONFIG paths at top of script)"
done

require_clean_git .

# ---------------------------------------------------------------------------
# Publish beta
# ---------------------------------------------------------------------------
log "Publishing beta of $COMMON_PACKAGE_NAME..."
log "npm will prompt you to press Enter to open the browser for 2FA — scan the QR with your phone, then publish will continue automatically."

npm run publish:beta

NEW_VERSION=$(node -p "require('./package.json').version")
log "Published $COMMON_PACKAGE_NAME@$NEW_VERSION"

# ---------------------------------------------------------------------------
# Install in frontend, backend & mobile
# ---------------------------------------------------------------------------
log "Installing $COMMON_PACKAGE_NAME@$NEW_VERSION in frontend, backend"
for dir in "$FRONTEND_DIR" "$BACKEND_DIR" ; do
  pushd "$dir" > /dev/null
  npm install "${COMMON_PACKAGE_NAME}@${NEW_VERSION}"
  popd > /dev/null
done

log "Done. $COMMON_PACKAGE_NAME@$NEW_VERSION installed in frontend, backend & mobile."