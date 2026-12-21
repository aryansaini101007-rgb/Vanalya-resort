"use client";

import { Minus, Plus } from "lucide-react";

interface GuestCounterProps {
  label: string;
  value: number;
  min: number;
  max?: number;
  onChange: (next: number) => void;
}

export function GuestCounter({
  label,
  value,
  min,
  max = 20,
  onChange,
}: GuestCounterProps) {
  const canDec = value > min;
  const canInc = value < max;

  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-[#AAB69E] bg-[#FAF7EF] px-3.5 py-2.5 sm:px-4 sm:py-3">
      <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#172C20]">
        {label}
      </span>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => canDec && onChange(value - 1)}
          disabled={!canDec}
          aria-label={`Decrease ${label.toLowerCase()}`}
          className="w-8 h-8 rounded-full border border-[#AAB69E] flex items-center justify-center text-[#103B25] hover:bg-[#E3EBD9] active:scale-95 transition-all disabled:opacity-35 disabled:hover:bg-transparent disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103B25]"
        >
          <Minus className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <span
          aria-live="polite"
          className="min-w-[1.5rem] text-center text-base font-medium text-[#172C20] tabular-nums transition-transform duration-150"
        >
          {value}
        </span>

        <button
          type="button"
          onClick={() => canInc && onChange(value + 1)}
          disabled={!canInc}
          aria-label={`Increase ${label.toLowerCase()}`}
          className="w-8 h-8 rounded-full border border-[#AAB69E] flex items-center justify-center text-[#103B25] hover:bg-[#E3EBD9] active:scale-95 transition-all disabled:opacity-35 disabled:hover:bg-transparent disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103B25]"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
