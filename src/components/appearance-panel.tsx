import { SlidersHorizontal } from "lucide-react";
import { CORRECTIONS, CORNER_STYLES, DOT_STYLES, type StyleSettings } from "../lib/qr";
import { Color, SectionTitle, Select, Slider, Toggle } from "./controls";

const shapeLabels = {
  square: "Square", rounded: "Rounded", dots: "Dots", classy: "Classy",
  "classy-rounded": "Classy rounded", "extra-rounded": "Extra rounded", dot: "Dot",
};

const dots = DOT_STYLES.map((shape) => [shape, shapeLabels[shape]] as const);
const corners = CORNER_STYLES.map((shape) => [shape, shapeLabels[shape]] as const);

export const stylePresets = [
  { name: "Classic", foreground: "#18181b", background: "#ffffff", dots: "square", cornerSquare: "square", cornerDot: "square" },
  { name: "Citrus", foreground: "#25302b", background: "#fff1b8", dots: "rounded", cornerSquare: "extra-rounded", cornerDot: "dot" },
  { name: "Midnight", foreground: "#ffffff", background: "#1d2542", dots: "dots", cornerSquare: "extra-rounded", cornerDot: "dot" },
  { name: "Rose", foreground: "#442c39", background: "#ffe8e2", dots: "classy-rounded", cornerSquare: "extra-rounded", cornerDot: "dot" },
] as const satisfies readonly (Pick<StyleSettings, "foreground" | "background" | "dots" | "cornerSquare" | "cornerDot"> & { name: string })[];

export type UpdateStyle = <K extends keyof StyleSettings>(key: K, value: StyleSettings[K]) => void;

export function AppearancePanel({ style, onStyle, onPreset }: { style: StyleSettings; onStyle: UpdateStyle; onPreset: (preset: (typeof stylePresets)[number]) => void }) {
  return (
    <section className="panel">
      <SectionTitle icon={<SlidersHorizontal size={17} />}>Appearance</SectionTitle>
      <div className="style-presets" role="group" aria-label="Appearance presets">
        {stylePresets.map((preset) => (
          <button className="style-preset" key={preset.name} type="button"
            aria-pressed={!style.transparent && style.foreground === preset.foreground && style.background === preset.background && style.dots === preset.dots && style.cornerSquare === preset.cornerSquare && style.cornerDot === preset.cornerDot}
            onClick={() => onPreset(preset)}>
            <span className="preset-swatch" style={{ backgroundColor: preset.background }} aria-hidden="true"><i style={{ backgroundColor: preset.foreground }} /><i style={{ backgroundColor: preset.foreground }} /><i style={{ backgroundColor: preset.foreground }} /></span>
            <span>{preset.name}</span>
          </button>
        ))}
      </div>
      <div className="field-grid appearance-fields">
        <div className="field">
          <span id="correction-label">Error correction</span>
          <div className="segments" role="group" aria-labelledby="correction-label">
            {CORRECTIONS.map((level) => (
              <button type="button" key={level} aria-pressed={style.correction === level} onClick={() => onStyle("correction", level)}>{level}</button>
            ))}
          </div>
        </div>
        <Select label="Dot style" value={style.dots} options={dots} onChange={(value) => onStyle("dots", value)} />
        <Select label="Corner square" value={style.cornerSquare} options={corners} onChange={(value) => onStyle("cornerSquare", value)} />
        <Select label="Corner dot" value={style.cornerDot} options={corners} onChange={(value) => onStyle("cornerDot", value)} />
      </div>
      <div className="appearance-divider" />
      <div className="field-grid">
        <Color label="Foreground" value={style.foreground} onChange={(value) => onStyle("foreground", value)} />
        <Color label="Background" value={style.background} onChange={(value) => onStyle("background", value)} disabled={style.transparent} />
      </div>
      <div className="appearance-bottom">
        <Toggle label="Transparent background" checked={style.transparent} onChange={(value) => onStyle("transparent", value)} />
        <Slider label="Quiet zone" value={style.margin} min={0} max={48} display={`${style.margin} px`} onChange={(value) => onStyle("margin", value)} />
      </div>
    </section>
  );
}
