"use client";

import { Check, Clipboard, Download, Eye, FileCode2, QrCode } from "lucide-react";
import { useEffect, useState } from "react";
import { PREVIEW_SIZE, renderQr, type StyleSettings } from "../lib/qr";
import { SectionTitle, Select } from "./controls";

const sizes = [["512", "512 px"], ["1024", "1024 px"], ["2048", "2048 px"]] as const;
type Size = (typeof sizes)[number][0];
type Action = "png" | "svg" | "copy";

function download(blob: Blob, format: "png" | "svg") {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `qr-studio.${format}`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

interface Preview {
  data: string;
  style: StyleSettings;
  logo?: string;
  url?: string;
  error?: string;
}

function isLightColor(color: string) {
  const [r, g, b] = [1, 3, 5].map((offset) => Number.parseInt(color.slice(offset, offset + 2), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 145;
}

export function PreviewPanel({ data, style, logo }: { data?: string; style: StyleSettings; logo?: string }) {
  const [preview, setPreview] = useState<Preview>();
  const [size, setSize] = useState<Size>("1024");
  const [busy, setBusy] = useState<Action>();
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);
  const isCurrent = Boolean(preview && preview.data === data && preview.style === style && preview.logo === logo);
  const previewError = isCurrent ? preview?.error : undefined;
  const previewUrl = preview?.url;

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  useEffect(() => {
    if (!data) return;
    let active = true;
    const timer = window.setTimeout(async () => {
      try {
        const blob = await renderQr(data, style, logo, PREVIEW_SIZE, "svg");
        if (!active) return;
        const url = URL.createObjectURL(blob);
        setPreview({ data, style, logo, url });
      } catch {
        if (active) setPreview({ data, style, logo, error: "This content could not fit in a QR code. Try shortening it or lowering error correction." });
      }
    }, 180);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [data, style, logo]);

  async function exportQr(action: Action) {
    if (!data || previewError || busy) return;
    setBusy(action);
    setFeedback("");
    setCopied(false);
    try {
      const format = action === "svg" ? "svg" : "png";
      if (action === "copy") {
        if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") {
          setFeedback("Clipboard access is unavailable here. You can download the PNG instead.");
          return;
        }
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": renderQr(data, style, logo, Number(size), "png") }),
        ]);
        setCopied(true);
        setFeedback("PNG copied to your clipboard.");
      } else {
        const blob = await renderQr(data, style, logo, Number(size), format);
        download(blob, format);
        setFeedback(`${format.toUpperCase()} downloaded.`);
      }
    } catch {
      setFeedback(action === "copy" ? "Could not copy the image. You can download the PNG instead." : "Could not export the image. Check the QR content and try again.");
    } finally {
      setBusy(undefined);
    }
  }

  const disabled = !data || !isCurrent || Boolean(previewError) || Boolean(busy);

  return (
    <aside className="panel preview-panel" aria-label="Preview and export">
      <div className="preview-heading">
        <SectionTitle icon={<Eye size={17} />}>Live preview</SectionTitle>
        <span className="live-badge"><span className="status-dot" /> {previewError ? "ERROR" : !data ? "WAITING" : isCurrent ? "READY" : "GENERATING"}</span>
      </div>
      <div className="preview-stage" aria-busy={Boolean(data && !isCurrent)}>
        <div className="qr-mount">
          <span className="stage-corner top-left" aria-hidden />
          <span className="stage-corner top-right" aria-hidden />
          <span className="stage-corner bottom-left" aria-hidden />
          <span className="stage-corner bottom-right" aria-hidden />
          <div className={style.transparent && isLightColor(style.foreground) && data && !previewError
            ? "qr-paper dark-checker"
            : "qr-paper"}>
            {data && !previewError && preview?.url ? (
              // The preview is a locally generated object URL.
              // eslint-disable-next-line @next/next/no-img-element
              <img key={preview.url} src={preview.url} alt="Generated QR code" draggable={false} />
            ) : (
              <div className="qr-empty"><QrCode size={86} strokeWidth={1.5} /><span>
                {previewError ? "QR code unavailable" : data ? "Generating your QR code…" : "Enter content to create a QR code"}
              </span></div>
            )}
          </div>
        </div>
      </div>
      {previewError && <p className="field-help warning" role="alert">{previewError}</p>}
      <div className="export-controls">
          <button className="button-primary" type="button" disabled={disabled} onClick={() => void exportQr("png")}>
            <Download size={17} /> Download PNG
          </button>
        <details className="more-export"><summary>More export options</summary>
        <Select label="PNG resolution" value={size} options={sizes} onChange={(value) => { setSize(value); setCopied(false); setFeedback(""); }} />
          <button className="button-secondary" type="button" disabled={disabled} onClick={() => void exportQr("svg")}>
            <FileCode2 size={17} /> Download SVG
          </button>
        <button className="button-copy" type="button" disabled={disabled} onClick={() => void exportQr("copy")}>
          {copied ? <Check size={16} /> : <Clipboard size={16} />} {copied ? "Image copied" : "Copy image to clipboard"}
        </button>
        </details>
        {data && (logo || style.transparent || style.margin < 16) && <p className="field-help">Scan a sample on its final background before printing.</p>}
        <p className="export-feedback" role="status">{feedback}</p>
      </div>
    </aside>
  );
}
