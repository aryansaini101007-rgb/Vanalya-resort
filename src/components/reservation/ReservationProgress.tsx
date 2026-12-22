"use client";

import { Check } from "lucide-react";
import type { ReservationStep } from "./types";

interface ReservationProgressProps {
  step: ReservationStep;
}

export function ReservationProgress({ step }: ReservationProgressProps) {
  const stepOneDone = step === 2;

  return (
    <div
      aria-label="Reservation progress"
      className="flex items-start justify-center w-full max-w-xs mx-auto"
    >
      {/* Step 1 */}
      <div className="flex flex-col items-center gap-1.5 shrink-0">
        <span
          aria-current={step === 1 ? "step" : undefined}
          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${
            stepOneDone
              ? "border border-[#103B25] bg-[#FAF7EF] text-[#103B25]"
              : "bg-[#103B25] text-[#FAF7EF] shadow-xs"
          }`}
        >
          {stepOneDone ? (
            <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          ) : (
            "1"
          )}
        </span>
        <span
          className={`text-[11px] font-medium whitespace-nowrap transition-colors ${
            step === 1 ? "text-[#172C20]" : "text-[#596455]"
          }`}
        >
          Dates & Guests
        </span>
      </div>

      {/* Connecting Animated Progress Line */}
      <div className="flex-1 h-[1.5px] bg-[#A7B99A]/60 mt-4 mx-2 sm:mx-3 overflow-hidden rounded-full">
        <div
          className={`h-full bg-[#103B25] transition-all duration-500 ease-out ${
            stepOneDone ? "w-full" : "w-0"
          }`}
        />
      </div>

      {/* Step 2 */}
      <div className="flex flex-col items-center gap-1.5 shrink-0">
        <span
          aria-current={step === 2 ? "step" : undefined}
          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${
            step === 2
              ? "bg-[#103B25] text-[#FAF7EF] shadow-xs"
              : "border border-[#A7B99A] bg-[#FAF7EF] text-[#596455]"
          }`}
        >
          2
        </span>
        <span
          className={`text-[11px] font-medium whitespace-nowrap transition-colors ${
            step === 2 ? "text-[#172C20]" : "text-[#596455]"
          }`}
        >
          Your Details
        </span>
      </div>
    </div>
  );
}
