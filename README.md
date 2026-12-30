# QR Studio

QR Studio generates direct, static QR codes entirely in the browser. It supports URLs, Google Review Place IDs, plain text, and Wi-Fi. QR data and logos stay on the device. Printed codes continue to encode the original content even if the app is removed. Linked destinations must remain available separately.

## Run locally

```sh
npm ci
npm run dev
```

## Build for static hosting

```sh
npm run build
```

Serve the generated `out/` directory with any static HTTP server. Clipboard image copying requires a secure context and browser support.

The app includes a sample destination so the initial preview is visible. Replace it with your own content. Uploaded logos are rasterized locally for compatibility and embedded in both exports. The QR modules in the SVG stay vector. Scan a sample of the final design before printing, especially when using a logo, transparent background, or a small quiet zone.
