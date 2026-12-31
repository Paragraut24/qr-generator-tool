# Project summary 01

This is the first project summary. For the current feature list and usage instructions, see [README.md](../../README.md). Future summaries should link back to this document.

## What was built

QR Studio is a client-side Next.js app that creates direct, static QR codes for URLs, Google Review links, plain text, and Wi-Fi credentials. It supports appearance presets, color and shape controls, error correction, quiet zones, optional center logos, PNG and SVG downloads, and PNG clipboard copying. The static export is published on Netlify.

## How it works

The content panel validates the selected input and builds the exact QR payload in `src/lib/payload.ts`. The generator holds content, appearance, and logo state. The preview debounces updates and dynamically loads `qr-code-styling` in the browser to avoid server-side rendering errors. PNG and SVG exports use the same payload and settings at the selected size. Uploaded logos are decoded and rasterized locally before embedding. No app server receives the QR content or uploaded logo.

The logo slider represents an intended visible width ratio. `src/lib/qr.ts` converts this ratio into the image area factor expected by `qr-code-styling`, then caps it to the library's recommended correction budget. The slider is enabled after a logo is uploaded. Its maximum adjusts with the chosen error correction level.

## Problems and resolutions

- The logo size control previously passed a width-like value to a library option measured as a share of correctable QR modules. The conversion and cap now make the change visible while preserving scannability limits.
- Static builds use Webpack because Turbopack's temporary worker port failed in the Cloud command sandbox. `next.config.ts` exports the site to `out/`.
- The local Cloud checkout fell behind GitHub while the Cloud runtime was unavailable. It was updated by fast-forward pull before the latest build and preview check.
- Netlify is serving a production upload. The repository includes `netlify.toml`, but automatic deployment from GitHub still requires connecting the repository to the Netlify project.

## Current verification

The latest GitHub commit built successfully with `npm run build` and passed `npm run typecheck`. In the local browser preview, the appearance preset changed the QR styling, a logo upload enabled the size slider, and moving the slider changed the generated logo size. The Cloud preview listener returned HTTP 200 on the machine's network address. The browser's automatic review blocked inspection of the hosted preview authentication route.
