import type { Options } from "qr-code-styling";

export const PREVIEW_SIZE = 256;
export const CORRECTIONS = ["L", "M", "Q", "H"] as const;
export const DOT_STYLES = ["square", "rounded", "dots", "classy", "classy-rounded"] as const;
export const CORNER_STYLES = ["square", "extra-rounded", "dot"] as const;

const correctionCapacity = { L: 0.07, M: 0.15, Q: 0.25, H: 0.3 };
export const MAX_LOGO_RATIO = { L: 0.18, M: 0.27, Q: 0.35, H: 0.35 };

export interface StyleSettings {
  correction: (typeof CORRECTIONS)[number];
  dots: (typeof DOT_STYLES)[number];
  cornerSquare: (typeof CORNER_STYLES)[number];
  cornerDot: (typeof CORNER_STYLES)[number];
  foreground: string;
  background: string;
  transparent: boolean;
  margin: number;
  hideDots: boolean;
  logoSize: number;
}

export const defaultStyle: StyleSettings = {
  correction: "H",
  dots: "square",
  cornerSquare: "square",
  cornerDot: "square",
  foreground: "#18181b",
  background: "#ffffff",
  transparent: false,
  margin: 20,
  hideDots: true,
  logoSize: 0.25,
};

export async function renderQr(
  data: string,
  style: StyleSettings,
  logo: string | undefined,
  size: number,
  format: "png" | "svg",
) {
  if (data.length > 7089) throw new Error("The content exceeds QR capacity.");
  // The library's byte encoder keeps only the low byte of each character.
  const qrData = /[^\x00-\x7F]/.test(data)
    ? Array.from(new TextEncoder().encode(data), (byte) => String.fromCharCode(byte)).join("")
    : data;
  const { default: QRCodeStyling } = await import("qr-code-styling");
  const scale = size / PREVIEW_SIZE;
  const options: Partial<Options> = {
    type: format === "svg" ? "svg" : "canvas",
    width: size,
    height: size,
    margin: Math.round(style.margin * scale),
    data: qrData,
    image: logo,
    qrOptions: { errorCorrectionLevel: style.correction },
    dotsOptions: { color: style.foreground, type: style.dots, roundSize: false },
    cornersSquareOptions: { color: style.foreground, type: style.cornerSquare },
    cornersDotOptions: { color: style.foreground, type: style.cornerDot },
    backgroundOptions: { color: style.transparent ? "transparent" : style.background },
    imageOptions: {
      hideBackgroundDots: style.hideDots,
      // qr-code-styling measures imageSize as a share of correctable modules.
      // Convert the slider’s intended side length into that area fraction.
      imageSize: Math.min(0.5, style.logoSize ** 2 / correctionCapacity[style.correction]),
      margin: Math.round(3 * scale),
      saveAsBlob: false,
    },
  };
  const result = await new QRCodeStyling(options).getRawData(format);
  if (!(result instanceof Blob)) throw new Error("The QR image could not be generated.");
  return result;
}
