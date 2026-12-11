#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

MODE="${1:-build}"
OUTPUT_DIR="dist"

case "$MODE" in
  build)
    echo "Building BetLink web export into '$OUTPUT_DIR'."
    echo "Expo will read EXPO_PUBLIC_CONVEX_URL from the environment or its .env files."
    npx expo export --platform web --output-dir "$OUTPUT_DIR"
    ;;

  convex)
    if [[ -z "${CONVEX_DEPLOY_KEY:-}" ]]; then
      echo "ERROR: Set CONVEX_DEPLOY_KEY for the intended Convex deployment." >&2
      exit 2
    fi
    if [[ "${CONFIRM_CONVEX_DEPLOY:-}" != "yes" ]]; then
      echo "ERROR: This mode changes a Convex deployment. Set CONFIRM_CONVEX_DEPLOY=yes to continue." >&2
      exit 2
    fi

    echo "Deploying Convex functions and building the web export into '$OUTPUT_DIR'."
    echo "The resulting static files still need to be published to your web host."
    npx convex deploy \
      --cmd "npx expo export --platform web --output-dir $OUTPUT_DIR" \
      --cmd-url-env-var-name EXPO_PUBLIC_CONVEX_URL \
      --message "BetLink release $(git rev-parse --short HEAD)"
    ;;

  -h|--help|help)
    cat <<'USAGE'
Usage:
  ./scripts/deploy-web.sh [build|convex]

Modes:
  build   Export the Expo web app to dist/ (default). Does not deploy anything.
  convex  Deploy Convex code using CONVEX_DEPLOY_KEY, then export the web app
          with the deployment URL set as EXPO_PUBLIC_CONVEX_URL. This mode
          requires CONFIRM_CONVEX_DEPLOY=yes. It does not publish the static
          files to a hosting provider.

Optional:
  EXPO_PUBLIC_CONVEX_URL        Required by Expo via environment/.env files in
                                build mode; supplied by Convex in convex mode.
USAGE
    ;;

  *)
    echo "Unknown mode '$MODE'. Use 'build', 'convex', or '--help'." >&2
    exit 2
    ;;
esac
