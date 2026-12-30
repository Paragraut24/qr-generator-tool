export type Preset = "url" | "review" | "text" | "wifi";
export type Security = "WPA" | "WEP" | "nopass";

export interface Content {
  url: string;
  review: string;
  text: string;
  ssid: string;
  password: string;
  security: Security;
}

const redirectHosts = [
  "bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "cutt.ly",
  "adf.ly", "linkvertise.com", "shorte.st", "ouo.io", "shorturl.at", "qrco.de", "qrfy.com",
];

function escapeWifi(value: string) {
  return value.replace(/[\\;,:"]/g, "\\$&");
}

export function getPayload(preset: Preset, content: Content) {
  if (preset === "wifi") {
    if (!content.ssid.trim() || (content.security !== "nopass" && !content.password)) return {};
    const password = content.security === "nopass" ? "" : `P:${escapeWifi(content.password)};`;
    return { data: `WIFI:T:${content.security};S:${escapeWifi(content.ssid)};${password};` };
  }

  const value = content[preset];
  if (!value.trim()) return {};
  if (preset === "text") return { data: value };
  if (preset === "review") {
    const placeId = value.trim();
    if (!/^[\w-]+$/.test(placeId)) return { error: "Enter a Google Place ID to build the review link." };
    return { data: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}` };
  }

  const data = value.trim();
  try {
    const url = new URL(data);
    if (!/^https?:\/\//i.test(data) || /\s/.test(data)) throw new Error();
    const host = url.hostname.toLowerCase().replace(/\.$/, "");
    const shortened = redirectHosts.some((known) => host === known || host.endsWith(`.${known}`));
    if (shortened && !(host === "goo.gl" && url.pathname.startsWith("/maps/"))) {
      return { data, warning: "This link may redirect or show ads. Use the direct destination URL when possible." };
    }
    return { data };
  } catch {
    return { error: "Enter a complete URL beginning with https:// or http://." };
  }
}
