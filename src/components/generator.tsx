"use client";

import { useState } from "react";
import { getPayload, type Content, type Preset } from "../lib/payload";
import { defaultStyle, MAX_LOGO_RATIO, type StyleSettings } from "../lib/qr";
import { AppearancePanel, type UpdateStyle } from "./appearance-panel";
import { ContentPanel } from "./content-panel";
import { LogoPanel, type Logo } from "./logo-panel";
import { PreviewPanel } from "./preview-panel";

export function Generator({ initialPreset = "url" }: { initialPreset?: Preset }) {
  const [preset, setPreset] = useState<Preset>(initialPreset);
  const [content, setContent] = useState<Content>({
    url: "",
    review: "",
    text: "",
    ssid: "",
    password: "",
    security: "WPA",
  });
  const [style, setStyle] = useState(defaultStyle);
  const [logo, setLogo] = useState<Logo>();

  function updateContent<K extends keyof Content>(key: K, value: Content[K]) {
    setContent((current) => ({ ...current, [key]: value }));
  }

  const updateStyle: UpdateStyle = (key, value) => {
    if (key === "correction") {
      const correction = value as StyleSettings["correction"];
      setStyle((current) => ({
        ...current,
        correction,
        logoSize: Math.min(current.logoSize, MAX_LOGO_RATIO[correction]),
      }));
      return;
    }
    setStyle((current) => ({ ...current, [key]: value }));
  };

  const payload = getPayload(preset, content);
  return (
    <div className="generator-layout">
      <div className="settings">
        <ContentPanel content={content} preset={preset} onPreset={setPreset} onContent={updateContent} payload={payload} />
        <details className="customize panel"><summary>Customize your QR code</summary>
        <AppearancePanel style={style} onStyle={updateStyle} onPreset={(preset) => {
          const { name, ...appearance } = preset;
          setStyle((current) => ({ ...current, ...appearance, transparent: false }));
        }} />
        <LogoPanel logo={logo} style={style} onStyle={updateStyle} onLogo={setLogo} />
        <button className="reset-style" onClick={() => { setStyle(defaultStyle); setLogo(undefined); }}>Reset appearance to defaults</button>
        </details>
      </div>
      <PreviewPanel data={payload.data} style={style} logo={logo?.source} />
    </div>
  );
}
