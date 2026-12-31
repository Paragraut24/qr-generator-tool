# QR Studio

A browser-based generator for direct, static QR codes. Create codes for links, Google Reviews, plain text, and Wi-Fi without a backend, redirect service, account, or tracking.

**Live app** [qr-generator-tool-b730.netlify.app](https://qr-generator-tool-b730.netlify.app/)

## Features

- Live preview with a simple paste, preview, and download flow
- URL validation and a warning for common redirect and short-link domains
- Google Review links generated from a Google Place ID
- Wi-Fi codes for WPA/WPA2, WEP, and open networks
- Foreground and background colors, dot and corner shapes, error correction, quiet zone, and transparency
- Optional PNG or SVG center logo with a size limit and scannability guidance
- PNG downloads at 512, 1024, or 2048 px, scalable SVG downloads, and PNG clipboard copying
- Responsive layout and reduced-motion-aware preview feedback

QR content and uploaded logos are processed in your browser. A downloaded code contains the destination or text directly. A linked page must remain available for its QR code to keep leading somewhere useful.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The initial field is blank. Paste a link or select **Try an example** to see a preview.

## Build

```sh
npm run typecheck
npm run build
```

Next.js exports the static site to `out/`. Serve that directory with any static HTTP host. Image copying needs browser clipboard support and a secure context, such as HTTPS.

## Deployment

The current production site is on Netlify. Its build command is `npm run build` and its publish directory is `out`, as set in [netlify.toml](netlify.toml). The current production release was deployed by upload. To deploy every future push automatically, connect this GitHub repository to the Netlify project and select `main` as the production branch.

Scan a sample on its final background before printing, particularly when using a logo, transparency, or a small quiet zone. Uploaded logos are embedded as raster images for compatibility while the QR modules in SVG downloads remain vector.
