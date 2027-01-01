import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "../lib/site";
import "./globals.css";
import "./guides.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "QR Studio · Static QR Code Generator",
  description: "Create and customize static QR codes in your browser. Download as PNG or SVG.",
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    title: "QR Studio · Static QR Code Generator",
    description: "Create direct, static QR codes for links, Google Reviews, and Wi-Fi in your browser.",
    url: `${siteUrl}/`,
    siteName: "QR Studio",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
