#!/usr/bin/env bash
set -euo pipefail

INTERVAL=${INTERVAL:-10}
TIMEOUT=${TIMEOUT:-300}

NAME=$(node -p "require('./package.json').name")
VERSION=$(node -p "require('./package.json').version")

echo "Waiting for $NAME@$VERSION on npm..."

START=$(date +%s)
while true; do
  PUBLISHED=$(npm view "$NAME@$VERSION" version --prefer-online 2>/dev/null || true)
  if [[ "$PUBLISHED" == "$VERSION" ]]; then
    echo "✅ $NAME@$VERSION is live on npm"
    exit 0
  fi
  ELAPSED=$(( $(date +%s) - START ))
  if [[ "$ELAPSED" -ge "$TIMEOUT" ]]; then
    echo "❌ Timed out after ${TIMEOUT}s waiting for $NAME@$VERSION"
    exit 1
  fi
  echo "  not yet... retrying in ${INTERVAL}s"
  sleep "$INTERVAL"
done
