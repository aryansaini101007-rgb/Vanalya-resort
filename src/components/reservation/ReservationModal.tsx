"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock, X } from "lucide-react";
import { ReservationImagePanel } from "./ReservationImagePanel";
import { ReservationProgress } from "./ReservationProgress";
import { ReservationDatePicker } from "./ReservationDatePicker";
import { GuestCounter } from "./GuestCounter";
import { ReservationDetails } from "./ReservationDetails";
import type { ReservationDraft, ReservationStep } from "./types";

interface ReservationModalProps {
  isOpen: boolean;
  inline?: boolean;
  draft: ReservationDraft;
  step: ReservationStep;
  onUpdateDraft: (patch: Partial<ReservationDraft>) => void;
  onSetStep: (step: ReservationStep) => void;
  onClose?: () => void;
}

export function ReservationFlowCard({
  inline = false,
  draft,
  step,
  onUpdateDraft,
  onSetStep,
  onClose,
}: Omit<ReservationModalProps, "isOpen">) {
  const [stepOneError, setStepOneError] = useState("");
  const [transitionDir, setTransitionDir] = useState<"forward" | "back">("forward");

  const handleContinue = () => {
    if (!draft.checkIn || !draft.checkOut) {
      setStepOneError("Please select check-in and check-out dates.");
      return;
    }
    if (draft.checkOut <= draft.checkIn) {
      setStepOneError("Check-out must be after check-in.");
      return;
    }
    setStepOneError("");
    setTransitionDir("forward");
    onSetStep(2);
  };

  const handleEditStepOne = () => {
    setTransitionDir("back");
    onSetStep(1);
  };

  return (
    <div
      className={`relative w-full bg-[#FAF7EF] text-[#172C20] overflow-hidden ${
        inline
          ? "rounded-[24px] lg:rounded-[28px] shadow-[0_24px_70px_rgba(16,59,37,0.12)] border border-[#AAB69E]/35 grid grid-cols-1 md:grid-cols-[42%_58%]"
          : "md:w-[88vw] md:max-w-[1220px] max-h-[96dvh] md:max-h-[90dvh] rounded-t-[26px] md:rounded-[28px] shadow-[0_32px_90px_rgba(10,24,17,0.38)] flex flex-col md:grid md:grid-cols-[42%_58%] md:grid-rows-[minmax(0,1fr)] min-h-0"
      }`}
    >
      {/* Close Button (Modal mode only) */}
      {!inline && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation enquiry"
          className="absolute top-3.5 right-3.5 z-30 w-11 h-11 rounded-full bg-[#FAF7EF]/95 border border-[#A7B99A]/80 text-[#103B25] flex items-center justify-center shadow-sm hover:bg-white hover:scale-105 active:scale-95 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103B25]"
        >
          <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}

      {/* Left Panel (Desktop) / Compact Top Banner (Mobile) */}
      <div className="md:hidden">
        <ReservationImagePanel
          checkIn={draft.checkIn}
          checkOut={draft.checkOut}
          adults={draft.adults}
          childrenCount={draft.children}
          compactMobile
        />
      </div>
      <div className="hidden md:block h-full">
        <ReservationImagePanel
          checkIn={draft.checkIn}
          checkOut={draft.checkOut}
          adults={draft.adults}
          childrenCount={draft.children}
        />
      </div>

      {/* Right Panel — Scrollable Active Step (native scroll allowed, Lenis excluded) */}
      <div
        data-lenis-prevent
        data-lenis-prevent-wheel
        data-lenis-prevent-touch
        className={`flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y px-5 py-6 sm:px-8 sm:py-7 lg:px-11 lg:py-8 ${
          !inline ? "pb-[max(1.75rem,env(safe-area-inset-bottom))]" : ""
        }`}
      >
        <div className="max-w-lg mx-auto space-y-5">
          {/* Two-Step Progress Indicator */}
          <div className={!inline ? "pt-10 md:pt-1" : "pt-1"}>
            <ReservationProgress step={step} />
          </div>

          {/* Step Content with Smooth Directional Transition */}
          <div
            key={step}
            className={
              transitionDir === "forward"
                ? "res-step-enter-forward"
                : "res-step-enter-back"
            }
          >
            {step === 1 ? (
              <div className="space-y-5">
                <h2 className="font-serif text-[1.85rem] sm:text-[2.15rem] font-normal text-[#103B25] leading-tight">
                  When would you like to stay?
                </h2>

                <ReservationDatePicker
                  checkIn={draft.checkIn}
                  checkOut={draft.checkOut}
                  onChange={(nextIn, nextOut) => {
                    setStepOneError("");
                    onUpdateDraft({ checkIn: nextIn, checkOut: nextOut });
                  }}
                  error={stepOneError}
                />

                {/* Guest Counters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <GuestCounter
                    label="Adults"
                    value={draft.adults}
                    min={1}
                    max={30}
                    onChange={(adults) => onUpdateDraft({ adults })}
                  />
                  <GuestCounter
                    label="Children"
                    value={draft.children}
                    min={0}
                    max={20}
                    onChange={(children) => onUpdateDraft({ children })}
                  />
                </div>

                {/* Confirmed Check-in/Check-out Timings */}
                <p className="flex items-center justify-center gap-2 text-xs text-[#596455] pt-0.5">
                  <Clock className="w-3.5 h-3.5 text-[#103B25] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span>Check-in: 12 noon · Check-out: 11:00 AM.</span>
                </p>

                {/* Step 1 Continue Button */}
                <button
                  type="button"
                  onClick={handleContinue}
                  className="group w-full min-h-[54px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#103B25] text-[#FAF7EF] px-6 py-3.5 text-sm font-semibold tracking-wide hover:bg-[#123421] active:scale-[0.99] transition-all shadow-[0_10px_28px_rgba(16,59,37,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103B25]"
                >
                  <span>Continue to Your Details</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              </div>
            ) : (
              <ReservationDetails
                draft={draft}
                onUpdate={onUpdateDraft}
                onEditStepOne={handleEditStepOne}
                onOpenLegalLink={onClose}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReservationModal({
  isOpen,
  draft,
  step,
  onUpdateDraft,
  onSetStep,
  onClose,
}: ReservationModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  // Focus trap + Escape key handling
  useEffect(() => {
    if (!isOpen) return;

    const container = dialogRef.current;
    const focusables = () =>
      container
        ? Array.from(
            container.querySelectorAll<HTMLElement>(
              'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          )
        : [];

    // Focus the dialog on open
    const timer = window.setTimeout(() => {
      const first = focusables()[0];
      first?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose?.();
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Reservation enquiry"
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6"
    >
      {/* Subtle translucent backdrop with minimal 4px blur */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="res-backdrop-enter absolute inset-0 bg-[#0A1811]/30 backdrop-blur-[4px]"
      />

      {/* Modal Surface */}
      <div
        ref={dialogRef}
        className="res-modal-enter relative z-10 w-full md:w-auto max-h-[96dvh] md:max-h-[90dvh] flex flex-col justify-end md:justify-center items-center"
      >
        <ReservationFlowCard
          draft={draft}
          step={step}
          onUpdateDraft={onUpdateDraft}
          onSetStep={onSetStep}
          onClose={onClose}
        />
      </div>
    </div>
  );
}
