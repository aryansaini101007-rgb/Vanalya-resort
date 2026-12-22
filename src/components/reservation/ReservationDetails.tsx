"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";
import {
  ACCOMMODATION_OPTIONS,
  PICKUP_OPTIONS,
  formatCompactRange,
  formatLiveSummary,
  type AccommodationOption,
  type PickupOption,
  type ReservationDraft,
} from "./types";

interface ReservationDetailsProps {
  draft: ReservationDraft;
  onUpdate: (patch: Partial<ReservationDraft>) => void;
  onEditStepOne: () => void;
  onOpenLegalLink?: () => void;
}

export function ReservationDetails({
  draft,
  onUpdate,
  onEditStepOne,
  onOpenLegalLink,
}: ReservationDetailsProps) {
  const [nameError, setNameError] = useState("");
  const [touched, setTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitLockRef = useRef(false);

  const rangeLabel = formatCompactRange(draft.checkIn, draft.checkOut);
  const summaryLabel = formatLiveSummary(
    draft.checkIn,
    draft.checkOut,
    draft.adults,
    draft.children
  );

  const validateName = (value: string) =>
    value.trim().length < 2 ? "Please enter your full name." : "";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitLockRef.current) return;

    setTouched(true);
    const err = validateName(draft.fullName);
    setNameError(err);
    if (err) return;

    submitLockRef.current = true;
    setIsSubmitting(true);

    const whatsappUrl = buildWhatsAppBookingUrl({
      fullName: draft.fullName.trim(),
      checkIn: draft.checkIn,
      checkOut: draft.checkOut,
      adults: draft.adults,
      children: draft.children,
      accommodation: draft.roomType,
      pickupAssistance: draft.pickupAssistance,
      requests: draft.requests.trim(),
    });

    // Exactly ONE navigation — never fall back to window.location.assign()
    // because window.open with "noopener,noreferrer" always returns null.
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    window.setTimeout(() => {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <h2 className="font-serif text-3xl sm:text-[2.15rem] font-normal text-[#103B25] leading-tight">
        Your Details
      </h2>

      {/* Editable Stay Summary */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#AAB69E] bg-[#FAF7EF] px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0 text-sm text-[#172C20]">
          <Calendar className="w-4 h-4 text-[#103B25] shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <p className="truncate tabular-nums">
            <span className="font-medium">{rangeLabel}</span>
            <span className="text-[#596455] mx-2">·</span>
            <span>{summaryLabel}</span>
            {draft.roomType !== "Help me choose" && (
              <>
                <span className="text-[#596455] mx-2">·</span>
                <span className="font-medium text-[#103B25]">{draft.roomType}</span>
              </>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={onEditStepOne}
          className="text-xs font-semibold text-[#103B25] underline underline-offset-4 hover:text-[#123421] shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103B25]"
        >
          Edit
        </button>
      </div>

      {/* Full Name (Required) */}
      <div>
        <label
          htmlFor="res-full-name"
          className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#596455] mb-1.5"
        >
          Full Name *
        </label>
        <input
          id="res-full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={draft.fullName}
          onChange={(e) => {
            onUpdate({ fullName: e.target.value });
            if (touched) setNameError(validateName(e.target.value));
          }}
          onBlur={() => {
            setTouched(true);
            setNameError(validateName(draft.fullName));
          }}
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? "res-full-name-err" : undefined}
          placeholder="Your full name"
          className="w-full rounded-xl border border-[#AAB69E] bg-[#FAF7EF] px-4 py-3 text-base sm:text-sm text-[#172C20] placeholder:text-[#596455]/60 focus:border-[#103B25] focus:outline-none transition-colors"
        />
        {nameError && (
          <p id="res-full-name-err" role="alert" className="mt-1 text-xs text-red-800">
            {nameError}
          </p>
        )}
      </div>

      {/* Preferred Accommodation (Optional) — replaces phone field */}
      <div>
        <label
          htmlFor="res-room-type"
          className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#596455] mb-1.5"
        >
          Preferred Accommodation <span className="normal-case tracking-normal font-normal">(optional)</span>
        </label>
        <select
          id="res-room-type"
          name="roomType"
          value={draft.roomType}
          onChange={(e) =>
            onUpdate({ roomType: e.target.value as AccommodationOption })
          }
          className="w-full rounded-xl border border-[#AAB69E] bg-[#FAF7EF] px-4 py-3 text-base sm:text-sm text-[#172C20] focus:border-[#103B25] focus:outline-none transition-colors"
        >
          {ACCOMMODATION_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Pickup Assistance (Optional) — replaces email field */}
      <div>
        <label
          htmlFor="res-pickup"
          className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#596455] mb-1.5"
        >
          Pickup Assistance <span className="normal-case tracking-normal font-normal">(optional)</span>
        </label>
        <select
          id="res-pickup"
          name="pickupAssistance"
          value={draft.pickupAssistance}
          onChange={(e) =>
            onUpdate({ pickupAssistance: e.target.value as PickupOption })
          }
          className="w-full rounded-xl border border-[#AAB69E] bg-[#FAF7EF] px-4 py-3 text-base sm:text-sm text-[#172C20] focus:border-[#103B25] focus:outline-none transition-colors"
        >
          {PICKUP_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Special Requests (Optional) */}
      <div>
        <label
          htmlFor="res-requests"
          className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#596455] mb-1.5"
        >
          Special Requests <span className="normal-case tracking-normal font-normal">(optional)</span>
        </label>
        <textarea
          id="res-requests"
          name="requests"
          rows={3}
          maxLength={500}
          value={draft.requests}
          onChange={(e) => onUpdate({ requests: e.target.value })}
          placeholder="Celebrating something special or have a request for your stay?"
          className="w-full rounded-xl border border-[#AAB69E] bg-[#FAF7EF] px-4 py-3 text-base sm:text-sm text-[#172C20] placeholder:text-[#596455]/60 focus:border-[#103B25] focus:outline-none resize-none transition-colors"
        />
      </div>

      {/* Primary WhatsApp CTA */}
      <div className="pt-1 space-y-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group w-full min-h-[54px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#103B25] text-[#FAF7EF] px-6 py-3.5 text-sm font-semibold tracking-wide hover:bg-[#123421] active:scale-[0.99] transition-all disabled:opacity-60 shadow-[0_10px_28px_rgba(16,59,37,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103B25]"
        >
          <MessageCircle className="w-4 h-4 text-[#C6A875]" strokeWidth={1.75} aria-hidden="true" />
          <span>{isSubmitting ? "Opening WhatsApp..." : "Continue to WhatsApp"}</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>

        <p className="text-center text-xs text-[#596455] leading-relaxed">
          Review and send your enquiry on WhatsApp. Your booking is confirmed
          only by our reservations team.
        </p>

        <p className="text-center text-xs text-[#596455]">
          No WhatsApp? Call{" "}
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex items-center gap-1 text-[#103B25] font-medium underline underline-offset-4 hover:text-[#123421]"
          >
            <Phone className="w-3 h-3" strokeWidth={1.6} aria-hidden="true" />
            <span>+91 84499 99991</span>
          </a>
        </p>

        <p className="text-center text-xs text-[#596455]">
          <Link
            href="/privacy-policy"
            onClick={onOpenLegalLink}
            className="text-[#103B25] underline underline-offset-4 hover:text-[#123421]"
          >
            Privacy Policy
          </Link>
          <span className="mx-2 text-[#AAB69E]">|</span>
          <Link
            href="/terms"
            onClick={onOpenLegalLink}
            className="text-[#103B25] underline underline-offset-4 hover:text-[#123421]"
          >
            Terms & Conditions
          </Link>
        </p>
      </div>
    </form>
  );
}
