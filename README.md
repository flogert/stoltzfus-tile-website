# LANCO Tile and Stone

Next.js static portfolio. Use Node 24 and npm ci. Run npm run dev for development. The image preparation script creates responsive AVIF and WebP files from originals before each production build. Keep original images free of private metadata.

Run npm run lint, npm run build, npx playwright install chromium and npm test. For a project subpath set NEXT_PUBLIC_BASE_PATH to the slash-prefixed repository name and NEXT_PUBLIC_SITE_URL to the full site URL without a trailing slash before building and testing.

## Publication

Use GitHub Pages with GitHub Actions as the publishing source. The Pages workflow derives the path from Pages configuration, runs checks and publishes out. After a rename, run the workflow again. A verified custom domain needs DNS and Pages configuration.

## Content and integrations

Edit app/data.ts for projects and services. Supply matching before and after views only with permission. Add the before image ID to the preparation list and photos map and set the project before field. The first project image is the after view.

Optional public Actions variables include NEXT_PUBLIC_PHONE, NEXT_PUBLIC_ESTIMATE_EMAIL, NEXT_PUBLIC_ESTIMATE_ENDPOINT (HTTPS multipart POST, CORS enabled, 2xx on acceptance, validate attachments server-side), NEXT_PUBLIC_GOOGLE_REVIEWS_URL, NEXT_PUBLIC_CF_ANALYTICS_TOKEN and NEXT_PUBLIC_GOOGLE_VERIFICATION. Never put secrets in public variables. Without an endpoint, visitors share their own brief or save a text file. Confirm the contact destination and test delivery before advertising estimates.
