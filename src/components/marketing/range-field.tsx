import type { ReactNode } from "react";

/** A labelled slider with its value shown beside the label. */
export function RangeField({ id, label, value, display, min, max, step = 1, onChange }: {
  id: string; label: string; value: number; display: ReactNode; min: number; max: number; step?: number; onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] text-ink-2">{label}</label>
        <output htmlFor={id} className="text-lg font-medium text-ink tabular-nums">{display}</output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} className="mt-1 h-11 w-full cursor-pointer accent-brand" />
    </div>
  );
}
