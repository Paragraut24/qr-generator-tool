import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export function SectionTitle({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <h2 className="section-title"><span className="section-icon">{icon}</span>{children}</h2>;
}

export function Select<T extends string>({
  label, value, options, onChange,
}: {
  label: string;
  value: T;
  options: readonly (readonly [T, string])[];
  onChange: (value: T) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <span className="select-wrap">
        <select value={value} onChange={(event) => onChange(event.target.value as T)}>
          {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
        </select>
        <ChevronDown aria-hidden size={15} />
      </span>
    </label>
  );
}

export function Toggle({
  label, checked, onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span className="toggle-track" aria-hidden />
      <span>{label}</span>
    </label>
  );
}

export function Slider({
  label, value, min, max, step = 1, display, disabled, onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  display: string;
  disabled?: boolean;
  onChange: (value: number) => void;
}) {
  return (
    <label className="field slider">
      <span className="flex items-center justify-between gap-2">{label}<span className="range-value">{display}</span></span>
      <input type="range" value={value} min={min} max={max} step={step} disabled={disabled}
        onChange={(event) => onChange(event.target.valueAsNumber)} />
    </label>
  );
}

export function Color({
  label, value, onChange, disabled,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <label className="field color-field">
      <span>{label}</span>
      <span className="color-control">
        <input type="color" value={value} onChange={(event) => onChange(event.target.value)} disabled={disabled} />
        <span aria-hidden>{value.toUpperCase()}</span>
      </span>
    </label>
  );
}
