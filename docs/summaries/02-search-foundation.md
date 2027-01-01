# Project summary 02: Search foundation

This follows [Project summary 01](01-project-foundation.md), which describes the QR generator and its client-side rendering.

## What was built

The site now has three public guides for Google Review, menu, and Wi-Fi QR codes. Each page gives task-specific instructions, safety tips, and common answers, then presents the existing generator with the relevant content mode selected. The homepage links to the guides. Search metadata, canonical URLs, a sitemap, and robots instructions make the pages ready to submit to Google Search Console.

## How it works

Guide content is stored in `src/lib/guides.ts` and rendered through the static `[slug]` route. `generateStaticParams` exports only the three known guides. The generator accepts an initial content mode; its QR payload and export logic remain in the existing client-side components. `src/lib/site.ts` provides the production URL for metadata. Static sitemap and robots files in `public/` list the public pages. The guides use a separate stylesheet so the existing large global stylesheet stays untouched.

## Problems and resolutions

- The previous site had only one indexable page and no sitemap. Distinct, useful static pages now answer three common tasks and link directly to the matching generator.
- A generated robots route failed during Next's page-data collection in the Cloud build. Plain static robots and sitemap files avoid that route and are sufficient for four fixed URLs.
- Production URLs appear in metadata and the two static public files. A domain change needs all three locations updated together.
- The Netlify site is currently a manual upload. GitHub updates and production uploads are separate until continuous deployment is connected.

## Next owner steps

Verify the live URL in Google Search Console and submit `/sitemap.xml`. Review indexing and search performance over time before considering ads. Any future analytics or ad code requires updating the site's privacy claims.

## Verification

`npm run typecheck` passed. The production export built with `NEXT_TELEMETRY_DISABLED=1 npm run build` and contains the homepage, three guide pages, `sitemap.xml`, and `robots.txt`. The app was not started for interactive testing in this task.
