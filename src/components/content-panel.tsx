import { AlignLeft, CircleAlert, Link2, Star, Wifi } from "lucide-react";
import { getPayload, type Content, type Preset, type Security } from "../lib/payload";
import { SectionTitle, Select } from "./controls";

const modes = [
  { key: "url", label: "URL", icon: Link2 },
  { key: "review", label: "Google Review", icon: Star },
  { key: "text", label: "Plain Text", icon: AlignLeft },
  { key: "wifi", label: "Wi-Fi", icon: Wifi },
] as const;

const securityOptions = [["WPA", "WPA / WPA2"], ["WEP", "WEP"], ["nopass", "Open network"]] as const;

export function ContentPanel({
  content, preset, onPreset, onContent, payload,
}: {
  content: Content;
  preset: Preset;
  onPreset: (preset: Preset) => void;
  onContent: <K extends keyof Content>(key: K, value: Content[K]) => void;
  payload: ReturnType<typeof getPayload>;
}) {
  return (
    <section className="panel">
      <SectionTitle icon={<Link2 size={17} />}>QR content</SectionTitle>
      <div className="presets" role="group" aria-label="QR content type">
        {modes.map(({ key, label, icon: Icon }) => (
          <button key={key} type="button" aria-pressed={preset === key} onClick={() => onPreset(key)}>
            <Icon size={15} aria-hidden /> {label}
          </button>
        ))}
      </div>
      {preset === "url" && (
        <label className="field content-input">
          <span>Destination URL</span>
          <input type="url" value={content.url} placeholder="https://g.page/r/…/review"
            aria-invalid={Boolean(payload.error)} aria-describedby="content-help"
            onChange={(event) => onContent("url", event.target.value)} />
        </label>
      )}
      {preset === "review" && (
        <label className="field content-input">
          <span>Google Place ID</span>
          <input type="text" value={content.review} placeholder="ChIJ…"
            aria-invalid={Boolean(payload.error)} aria-describedby="content-help" spellCheck={false}
            onChange={(event) => onContent("review", event.target.value)} />
        </label>
      )}
      {preset === "text" && (
        <label className="field content-input">
          <span>Text to encode</span>
          <textarea rows={3} value={content.text} placeholder="Enter any text" aria-describedby="content-help"
            onChange={(event) => onContent("text", event.target.value)} />
        </label>
      )}
      {preset === "wifi" && (
        <div className="content-input grid gap-3">
          <div className="field-grid">
            <label className="field">
              <span>Network name (SSID)</span>
              <input type="text" value={content.ssid} autoComplete="off" onChange={(event) => onContent("ssid", event.target.value)} />
            </label>
            <Select<Security> label="Security" value={content.security} options={securityOptions} onChange={(value) => onContent("security", value)} />
          </div>
          {content.security !== "nopass" && (
            <label className="field">
              <span>Network password</span>
              <input type="password" value={content.password} autoComplete="off" onChange={(event) => onContent("password", event.target.value)} />
            </label>
          )}
        </div>
      )}
      <p id="content-help" className={payload.error || payload.warning ? "field-help warning" : "field-help"} aria-live="polite">
        {(payload.error || payload.warning) && <CircleAlert size={14} aria-hidden />}
        {payload.error ?? payload.warning ?? {
          url: "Use a direct URL to send people straight to your destination.",
          review: "Your Place ID becomes a direct link to write a Google review.",
          text: "The QR code stores your text exactly as entered.",
          wifi: "Anyone who scans the code can read the network credentials.",
        }[preset]}
      </p>
    </section>
  );
}
