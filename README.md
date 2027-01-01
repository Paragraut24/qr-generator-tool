# QR Studio

![QR Studio banner with colorful folder cards](docs/readme-banner.svg)

A browser-based tool for making direct, static QR codes. Paste a destination, customize the design, and download a code ready to share or print.

**[Open the live app →](https://qr-generator-tool-b730.netlify.app/)**

## Start with a guide

| Task | Guide |
| --- | --- |
| Ask for reviews | [Google Review QR code](https://qr-generator-tool-b730.netlify.app/google-review-qr-code/) |
| Share a hosted menu | [Menu QR code](https://qr-generator-tool-b730.netlify.app/menu-qr-code/) |
| Connect guests to Wi-Fi | [Wi-Fi QR code](https://qr-generator-tool-b730.netlify.app/wifi-qr-code/) |

Each guide explains the task and opens the generator with the right content type selected. The homepage links to all three.

## What can you make?

| Content | What goes into the code |
| --- | --- |
| **URL** | A direct link to a menu, page, or other destination |
| **Google Review** | A review link built from a Google Place ID |
| **Plain text** | The text you enter |
| **Wi-Fi** | Network name, security type, and password when needed |

The preview updates as you edit. Start with a Classic, Citrus, Midnight, or Rose appearance preset, then customize colors, dot and corner shapes, error correction, quiet zone, transparency, and an optional center logo. Export a **512, 1024, or 2048 px PNG**, download a **scalable SVG**, or copy the PNG to your clipboard.

### Private by design

QR content and uploaded logos are processed in your browser. The code contains the destination or text directly, with no redirect service or tracking. A link still depends on its destination staying available.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Paste a link or choose **Try an example** to create your first preview.

## Build and deploy

```sh
npm run typecheck
npm run build
```

Next.js writes the static site to `out/`. The included [Netlify configuration](netlify.toml) uses `npm run build` and publishes `out`.

The live Netlify release was deployed by upload. To deploy future pushes automatically, connect this repository to the Netlify project and set `main` as the production branch.

The static export includes `sitemap.xml` and `robots.txt` from `public/`. Canonical URLs use the Netlify address in `src/lib/site.ts`; update that constant and both public files if the production domain changes or pages are added.

To track indexing, add the site's URL-prefix property to Google Search Console, verify ownership, and submit `https://qr-generator-tool-b730.netlify.app/sitemap.xml`. Search Console does not require adding analytics code to the generator.

## Before printing

Scan a sample on its final background. This matters especially when using a center logo, transparency, or a small quiet zone. Uploaded logos are embedded as raster images for compatibility. QR modules remain vector in SVG downloads. Clipboard copying needs browser support and a secure context such as HTTPS.
