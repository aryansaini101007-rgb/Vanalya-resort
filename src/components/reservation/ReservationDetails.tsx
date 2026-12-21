"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, MessageCircle } from "lucide-react";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";
import {
  formatCompactRange,
  formatLiveSummary,
  type ReservationDraft,
} from "./types";

interface ReservationDetailsProps {
  draft: ReservationDraft;
  onUpdate: (patch: Partial<ReservationDraft>) => void;
  onEditStepOne: () => void;
  onOpenLegalLink?: () => void;
}

type DetailErrors = Partial<Record<"fullName" | "phone" | "email", string>>;

export function ReservationDetails({
  draft,
  onUpdate,
  onEditStepOne,
  onOpenLegalLink,
}: ReservationDetailsProps) {
  const [errors, setErrors] = useState<DetailErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitLockRef = useRef(false);

  const rangeLabel = formatCompactRange(draft.checkIn, draft.checkOut);
  const summaryLabel = formatLiveSummary(
    draft.checkIn,
    draft.checkOut,
    draft.adults,
    draft.children
  );

  const validate = (data: ReservationDraft): DetailErrors => {
    const next: DetailErrors = {};
    if (data.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    const digits = data.phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) {
      next.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (data.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email.trim())) {
        next.email = "Please enter a valid email address.";
      }
    }
    return next;
  };

  const handleFieldChange = (
    field: keyof ReservationDraft,
    value: string
  ) => {
    const updated = { ...draft, [field]: value };
    onUpdate({ [field]: value });
    if (touched[field]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (field: "fullName" | "phone" | "email") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(draft));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitLockRef.current) return;

    setTouched({ fullName: true, phone: true, email: true });
    const validationErrors = validate(draft);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    submitLockRef.current = true;
    setIsSubmitting(true);

    const whatsappUrl = buildWhatsAppBookingUrl({
      fullName: draft.fullName.trim(),
      checkIn: draft.checkIn,
      checkOut: draft.checkOut,
      adults: draft.adults,
      children: draft.children,
      phone: draft.phone.trim(),
      email: draft.email.trim(),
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
        Your details
      </h2>

      {/* Compact Reservation Summary with Edit */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#AAB69E] bg-[#FAF7EF] px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0 text-sm text-[#172C20]">
          <Calendar className="w-4 h-4 text-[#103B25] shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <p className="truncate tabular-nums">
            <span className="font-medium">{rangeLabel}</span>
            <span className="text-[#596455] mx-2">·</span>
            <span>{summaryLabel}</span>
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

      {/* Full Name */}
      <div>
        <label
          htmlFor="res-full-name"
          className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#596455] mb-1.5"
        >
          Full name *
        </label>
        <input
          id="res-full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={draft.fullName}
          onChange={(e) => handleFieldChange("fullName", e.target.value)}
          onBlur={() => handleBlur("fullName")}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "res-full-name-err" : undefined}
          placeholder="Your full name"
          className="w-full rounded-xl border border-[#AAB69E] bg-[#FAF7EF] px-4 py-3 text-base sm:text-sm text-[#172C20] placeholder:text-[#596455]/60 focus:border-[#103B25] focus:outline-none transition-colors"
        />
        {errors.fullName && (
          <p id="res-full-name-err" role="alert" className="mt-1 text-xs text-red-800">
            {errors.fullName}
          </p>
        )}
      </div>

      {/* Phone / WhatsApp Number */}
      <div>
        <label
          htmlFor="res-phone"
          className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#596455] mb-1.5"
        >
          Phone / WhatsApp number *
        </label>
        <input
          id="res-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          maxLength={24}
          value={draft.phone}
          onChange={(e) => handleFieldChange("phone", e.target.value)}
          onBlur={() => handleBlur("phone")}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "res-phone-err" : undefined}
          placeholder="+91 98XXX XXXXX"
          className="w-full rounded-xl border border-[#AAB69E] bg-[#FAF7EF] px-4 py-3 text-base sm:text-sm text-[#172C20] placeholder:text-[#596455]/60 focus:border-[#103B25] focus:outline-none transition-colors"
        />
        {errors.phone && (
          <p id="res-phone-err" role="alert" className="mt-1 text-xs text-red-800">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Email (Optional) */}
      <div>
        <label
          htmlFor="res-email"
          className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#596455] mb-1.5"
        >
          Email <span className="normal-case tracking-normal font-normal">(optional)</span>
        </label>
        <input
          id="res-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={120}
          value={draft.email}
          onChange={(e) => handleFieldChange("email", e.target.value)}
          onBlur={() => handleBlur("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "res-email-err" : undefined}
          placeholder="name@example.com"
          className="w-full rounded-xl border border-[#AAB69E] bg-[#FAF7EF] px-4 py-3 text-base sm:text-sm text-[#172C20] placeholder:text-[#596455]/60 focus:border-[#103B25] focus:outline-none transition-colors"
        />
        {errors.email && (
          <p id="res-email-err" role="alert" className="mt-1 text-xs text-red-800">
            {errors.email}
          </p>
        )}
      </div>

      {/* Special Requests (Optional) */}
      <div>
        <label
          htmlFor="res-requests"
          className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#596455] mb-1.5"
        >
          Special requests <span className="normal-case tracking-normal font-normal">(optional)</span>
        </label>
        <textarea
          id="res-requests"
          name="requests"
          rows={3}
          maxLength={500}
          value={draft.requests}
          onChange={(e) => handleFieldChange("requests", e.target.value)}
          placeholder="Anything we should know to make your stay more comfortable?"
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
          Review your enquiry on WhatsApp before sending. This does not confirm a booking.
        </p>

        <p className="text-center text-xs text-[#596455]">
          <Link
            href="/privacy-policy"
            onClick={onOpenLegalLink}
            className="text-[#103B25] underline underline-offset-4 hover:text-[#123421]"
          >
            Privacy Policy
          </Link>
          <span className="mx-2 text-[#AAB69E]">·</span>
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
