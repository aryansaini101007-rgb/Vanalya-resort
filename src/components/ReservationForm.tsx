"use client";

import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, ExternalLink, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { accommodations } from "@/config/content";
import { siteConfig } from "@/config/site";
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  calculateNights,
} from "@/lib/whatsapp";

interface FormValues {
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  accommodation: string;
  fullName: string;
  email: string;
  phone: string;
  requests: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function getTodayIso(): string {
  return new Date().toISOString().split("T")[0];
}

function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}

export function ReservationForm() {
  const searchParams = useSearchParams();
  const today = useMemo(() => getTodayIso(), []);
  const submitLockRef = useRef(false);

  const initialAccommodation = useMemo(() => {
    const param = searchParams.get("accommodation")?.trim() || "";
    if (!param) return "";
    const match = accommodations.find(
      (item) =>
        item.title.toLowerCase() === param.toLowerCase() ||
        item.slug.toLowerCase() === param.toLowerCase()
    );
    return match ? match.title : param;
  }, [searchParams]);

  const [values, setValues] = useState<FormValues>(() => ({
    checkIn: searchParams.get("checkIn") || "",
    checkOut: searchParams.get("checkOut") || "",
    adults: searchParams.get("adults") || "2",
    children: "0",
    accommodation: initialAccommodation,
    fullName: "",
    email: "",
    phone: "",
    requests: "",
  }));
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fallbackLinks, setFallbackLinks] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const nights = useMemo(
    () => calculateNights(values.checkIn, values.checkOut),
    [values.checkIn, values.checkOut]
  );

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.checkIn) {
      next.checkIn = "Select a check-in date.";
    } else if (data.checkIn < today) {
      next.checkIn = "Check-in cannot be in the past.";
    }

    if (!data.checkOut) {
      next.checkOut = "Select a check-out date.";
    } else if (data.checkIn && data.checkOut <= data.checkIn) {
      next.checkOut = "Check-out must be at least one night after check-in.";
    }

    const adultsNum = Number(data.adults);
    if (!Number.isInteger(adultsNum) || adultsNum < 1 || adultsNum > 12) {
      next.adults = "Enter between 1 and 12 adults.";
    }

    const childrenNum = Number(data.children);
    if (!Number.isInteger(childrenNum) || childrenNum < 0 || childrenNum > 8) {
      next.children = "Enter between 0 and 8 children.";
    }

    if (sanitizeText(data.fullName).length < 2) {
      next.fullName = "Enter your full name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      next.email = "Enter a valid email address.";
    }

    const digits = data.phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) {
      next.phone = "Enter a valid phone or WhatsApp number.";
    }

    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (touched[field]) {
      setErrors(validate(updated));
    }
    if (fallbackLinks) {
      setFallbackLinks(null);
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitLockRef.current) return;

    const allTouched: Partial<Record<keyof FormValues, boolean>> = {
      checkIn: true,
      checkOut: true,
      adults: true,
      children: true,
      fullName: true,
      email: true,
      phone: true,
    };
    setTouched(allTouched);

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);

    const payload = {
      fullName: sanitizeText(values.fullName),
      checkIn: values.checkIn,
      checkOut: values.checkOut,
      adults: values.adults,
      children: values.children,
      accommodation: sanitizeText(values.accommodation),
      phone: sanitizeText(values.phone),
      email: values.email.trim(),
      requests: sanitizeText(values.requests),
    };

    const whatsappUrl = buildWhatsAppBookingUrl(payload);
    const messageBody = buildWhatsAppBookingMessage(payload);
    const mailtoUrl = `${siteConfig.contact.emailHref}?subject=${encodeURIComponent(
      `Stay Enquiry — ${payload.fullName} (${payload.checkIn})`
    )}&body=${encodeURIComponent(messageBody)}`;

    setFallbackLinks({ whatsappUrl, mailtoUrl });

    // Exactly ONE WhatsApp navigation.
    // Note: with "noopener,noreferrer", window.open() always returns null per the HTML spec
    // even when the tab/app opens successfully — never fall back to window.location.assign()
    // here or WhatsApp will receive the enquiry URL twice.
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    window.setTimeout(() => {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="check-in" className="block text-sm font-medium text-charcoal mb-2">
            Check-in date
          </label>
          <input
            id="check-in"
            name="checkIn"
            type="date"
            min={today}
            required
            value={values.checkIn}
            onChange={(e) => handleChange("checkIn", e.target.value)}
            onBlur={() => handleBlur("checkIn")}
            aria-invalid={Boolean(errors.checkIn)}
            aria-describedby={errors.checkIn ? "check-in-error" : undefined}
            className="w-full bg-ivory border border-charcoal/20 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
          />
          {errors.checkIn && (
            <p id="check-in-error" className="mt-1.5 text-xs text-red-800">
              {errors.checkIn}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="check-out" className="block text-sm font-medium text-charcoal mb-2">
            Check-out date
          </label>
          <input
            id="check-out"
            name="checkOut"
            type="date"
            min={values.checkIn || today}
            required
            value={values.checkOut}
            onChange={(e) => handleChange("checkOut", e.target.value)}
            onBlur={() => handleBlur("checkOut")}
            aria-invalid={Boolean(errors.checkOut)}
            aria-describedby={errors.checkOut ? "check-out-error" : undefined}
            className="w-full bg-ivory border border-charcoal/20 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
          />
          {errors.checkOut && (
            <p id="check-out-error" className="mt-1.5 text-xs text-red-800">
              {errors.checkOut}
            </p>
          )}
        </div>
      </div>

      {nights !== null && (
        <p className="text-xs text-forest font-medium -mt-4 tabular-nums">
          Selected duration: {nights} {nights === 1 ? "Night" : "Nights"}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <label htmlFor="adults" className="block text-sm font-medium text-charcoal mb-2">
            Adults
          </label>
          <select
            id="adults"
            name="adults"
            value={values.adults}
            onChange={(e) => handleChange("adults", e.target.value)}
            onBlur={() => handleBlur("adults")}
            aria-invalid={Boolean(errors.adults)}
            aria-describedby={errors.adults ? "adults-error" : undefined}
            className="w-full bg-ivory border border-charcoal/20 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "Adult" : "Adults"}
              </option>
            ))}
          </select>
          {errors.adults && (
            <p id="adults-error" className="mt-1.5 text-xs text-red-800">
              {errors.adults}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="children" className="block text-sm font-medium text-charcoal mb-2">
            Children
          </label>
          <select
            id="children"
            name="children"
            value={values.children}
            onChange={(e) => handleChange("children", e.target.value)}
            onBlur={() => handleBlur("children")}
            aria-invalid={Boolean(errors.children)}
            aria-describedby={errors.children ? "children-error" : undefined}
            className="w-full bg-ivory border border-charcoal/20 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
          >
            {[0, 1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "Child" : "Children"}
              </option>
            ))}
          </select>
          {errors.children && (
            <p id="children-error" className="mt-1.5 text-xs text-red-800">
              {errors.children}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="accommodation" className="block text-sm font-medium text-charcoal mb-2">
            Accommodation <span className="text-earth font-normal">(optional)</span>
          </label>
          <select
            id="accommodation"
            name="accommodation"
            value={values.accommodation}
            onChange={(e) => handleChange("accommodation", e.target.value)}
            className="w-full bg-ivory border border-charcoal/20 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
          >
            <option value="">Any available stay</option>
            {accommodations.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="full-name" className="block text-sm font-medium text-charcoal mb-2">
            Full name
          </label>
          <input
            id="full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={values.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            onBlur={() => handleBlur("fullName")}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "full-name-error" : undefined}
            placeholder="Your full name"
            className="w-full bg-ivory border border-charcoal/20 px-4 py-3 text-sm text-charcoal placeholder:text-earth/50 focus:border-forest focus:outline-none"
          />
          {errors.fullName && (
            <p id="full-name-error" className="mt-1.5 text-xs text-red-800">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={120}
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="name@example.com"
            className="w-full bg-ivory border border-charcoal/20 px-4 py-3 text-sm text-charcoal placeholder:text-earth/50 focus:border-forest focus:outline-none"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-800">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">
          Phone or WhatsApp number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          maxLength={24}
          value={values.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          onBlur={() => handleBlur("phone")}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          placeholder="+91 98XXX XXXXX"
          className="w-full bg-ivory border border-charcoal/20 px-4 py-3 text-sm text-charcoal placeholder:text-earth/50 focus:border-forest focus:outline-none"
        />
        {errors.phone && (
          <p id="phone-error" className="mt-1.5 text-xs text-red-800">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="requests" className="block text-sm font-medium text-charcoal mb-2">
          Special requests <span className="text-earth font-normal">(optional)</span>
        </label>
        <textarea
          id="requests"
          name="requests"
          rows={4}
          maxLength={600}
          value={values.requests}
          onChange={(e) => handleChange("requests", e.target.value)}
          placeholder="Dietary preferences, airport transfers from Dehradun, or villa preferences"
          className="w-full bg-ivory border border-charcoal/20 px-4 py-3 text-sm text-charcoal placeholder:text-earth/50 focus:border-forest focus:outline-none resize-y"
        />
      </div>

      <div className="space-y-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-forest text-ivory px-8 py-3.5 text-sm font-medium tracking-wide hover:bg-forest-deep transition-colors disabled:opacity-60"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          <span>{isSubmitting ? "Opening WhatsApp..." : "Continue to WhatsApp"}</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
        </button>

        <p className="text-xs text-earth leading-relaxed max-w-xl">
          Your enquiry details will be shared with WhatsApp to prepare a message
          for Vanalya Resort. You can review it before sending. This enquiry does
          not confirm a booking. Read our{" "}
          <Link
            href="/privacy-policy"
            className="text-forest underline underline-offset-4 hover:text-forest-deep"
          >
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link
            href="/terms"
            className="text-forest underline underline-offset-4 hover:text-forest-deep"
          >
            Terms & Conditions
          </Link>
          .
        </p>

        {fallbackLinks && (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-wrap items-center gap-4 pt-2 border-t border-charcoal/10 text-xs text-earth"
          >
            <span>If WhatsApp did not open automatically:</span>
            <a
              href={fallbackLinks.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-forest font-medium underline underline-offset-4 hover:text-forest-deep"
            >
              <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Open WhatsApp</span>
              <ExternalLink className="w-3 h-3" strokeWidth={1.5} aria-hidden="true" />
            </a>
            {siteConfig.contact.hasLiveEmail && (
              <a
                href={fallbackLinks.mailtoUrl}
                className="inline-flex items-center gap-1.5 text-charcoal underline underline-offset-4 hover:text-forest"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Send via Email instead</span>
              </a>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
