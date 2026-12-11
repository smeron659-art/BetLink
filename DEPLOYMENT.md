# BetLink deployment

This repository has no configured static web host (for example, Vercel, Netlify, or Cloudflare Pages). The helper below builds the Expo web export and can optionally deploy Convex functions; it does not publish the generated `dist/` directory to a public host.

## Build the web app

```sh
./scripts/deploy-web.sh build
```

Expo reads `EXPO_PUBLIC_CONVEX_URL` from the shell or its supported `.env` files. The static export is written to `dist/` (ignored by Git) and can then be uploaded or connected to your chosen static hosting provider.

## Deploy Convex and build the web app

Only use this when you intend to update the Convex deployment selected by `CONVEX_DEPLOY_KEY`:

```sh
export CONVEX_DEPLOY_KEY='…'  # keep this secret; do not commit it
export CONFIRM_CONVEX_DEPLOY=yes
./scripts/deploy-web.sh convex
```

Use the key for the intended environment (production or preview). Convex runs the Expo export as part of its deploy command and provides the deployment URL as `EXPO_PUBLIC_CONVEX_URL`. The static files still need to be published to your frontend host after the command completes.

## Frontend hosting

Choose and configure a hosting provider before automating public web publishing. Provider-specific commands, environment variables, routing fallbacks, and credentials are intentionally not guessed or embedded in this repository.
