# Mistake Log

### Next build attempted to write under a read-only home directory
**Problem:** The production build stopped before compilation with an EROFS error from Next telemetry.
**Context:** Running `npm run build` in this Cloud workspace.
**Solution:** Run the build with `NEXT_TELEMETRY_DISABLED=1` so it does not write telemetry config under the read-only home directory.
**Date:** 2027-01-01

### Generated robots route failed in the static build
**Problem:** The build compiled but failed to collect page data for `/robots.txt`.
**Context:** Next.js static export with a `src/app/robots.ts` metadata route.
**Solution:** Use `public/robots.txt` and `public/sitemap.xml` for the site's four fixed URLs.
**Date:** 2027-01-01
