import { CircleAlert, ImagePlus, Image as ImageIcon, X } from "lucide-react";
import { useRef, useState } from "react";
import { MAX_LOGO_RATIO, type StyleSettings } from "../lib/qr";
import type { UpdateStyle } from "./appearance-panel";
import { SectionTitle, Slider, Toggle } from "./controls";

export interface Logo {
  source: string;
  name: string;
}

async function prepareLogo(file: File): Promise<Logo> {
  if (!/\.(png|svg)$/i.test(file.name)) throw new Error("Choose a PNG or SVG logo.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Choose a logo under 5 MB.");

  const type = /\.svg$/i.test(file.name) ? "image/svg+xml" : "image/png";
  const url = URL.createObjectURL(new Blob([file], { type }));
  try {
    const image = new window.Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 768 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas unavailable");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return { source: canvas.toDataURL("image/png"), name: file.name };
  } catch {
    throw new Error("That logo could not be opened. Choose a valid PNG or SVG.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function LogoPanel({
  logo, style, onLogo, onStyle,
}: {
  logo: Logo | undefined;
  style: StyleSettings;
  onLogo: (logo: Logo | undefined) => void;
  onStyle: UpdateStyle;
}) {
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const revision = useRef(0);

  async function selectFile(file: File | undefined) {
    if (!file) return;
    const request = ++revision.current;
    setError("");
    try {
      const image = await prepareLogo(file);
      if (request === revision.current) onLogo(image);
    } catch (error) {
      if (request === revision.current) setError((error as Error).message);
    }
  }

  return (
    <section className="panel">
      <SectionTitle icon={<ImageIcon size={17} />}>Center logo</SectionTitle>
      <label className={`upload-zone${dragging ? " dragging" : ""}`}
        onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void selectFile(event.dataTransfer.files[0]);
        }}>
        <input className="sr-only" type="file" accept="image/png,image/svg+xml,.png,.svg" onChange={(event) => {
          void selectFile(event.target.files?.[0]);
          event.target.value = "";
        }} />
        <ImagePlus size={20} aria-hidden />
        <span><strong>Click to upload</strong> or drag and drop</span>
        <small>PNG or SVG, up to 5 MB</small>
      </label>
      {logo && (
        <div className="file-row">
          <span className="truncate">{logo.name}</span>
          <button type="button" className="icon-button" aria-label="Remove logo" onClick={() => {
            revision.current++;
            setError("");
            onLogo(undefined);
          }}><X size={17} /></button>
        </div>
      )}
      <div className="appearance-bottom logo-settings">
        <Toggle label="Hide dots behind logo" checked={style.hideDots} onChange={(value) => onStyle("hideDots", value)} />
        <Slider label="Logo size" value={style.logoSize} min={0.15} max={MAX_LOGO_RATIO[style.correction]} step={0.01}
          display={`${Math.round(style.logoSize * 100)}%`} disabled={!logo} onChange={(value) => onStyle("logoSize", value)} />
      </div>
      {!logo && <p className="field-help">Upload a logo to adjust its size.</p>}
      {error && <p className="field-help warning" role="alert"><CircleAlert size={14} />{error}</p>}
      {logo && style.correction !== "H" && (
        <p className="field-help warning"><CircleAlert size={14} />Use error correction H for better scanning with a logo.</p>
      )}
    </section>
  );
}
