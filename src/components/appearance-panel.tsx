import { SlidersHorizontal } from "lucide-react";
import { CORRECTIONS, CORNER_STYLES, DOT_STYLES, type StyleSettings } from "../lib/qr";
import { Color, SectionTitle, Select, Slider, Toggle } from "./controls";

const shapeLabels = {
  square: "Square", rounded: "Rounded", dots: "Dots", classy: "Classy",
  "classy-rounded": "Classy rounded", "extra-rounded": "Extra rounded", dot: "Dot",
};

const dots = DOT_STYLES.map((shape) => [shape, shapeLabels[shape]] as const);
const corners = CORNER_STYLES.map((shape) => [shape, shapeLabels[shape]] as const);

export type UpdateStyle = <K extends keyof StyleSettings>(key: K, value: StyleSettings[K]) => void;

export function AppearancePanel({ style, onStyle }: { style: StyleSettings; onStyle: UpdateStyle }) {
  return (
    <section className="panel">
      <SectionTitle icon={<SlidersHorizontal size={17} />}>Appearance</SectionTitle>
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
