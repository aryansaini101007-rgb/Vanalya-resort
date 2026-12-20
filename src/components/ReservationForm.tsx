"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, ExternalLink, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

interface FormValues {
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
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
  const [values, setValues] = useState<FormValues>(() => ({
    checkIn: searchParams.get("checkIn") || "",
    checkOut: searchParams.get("checkOut") || "",
    adults: searchParams.get("adults") || "2",
    children: "0",
    fullName: "",
    email: "",
    phone: "",
    requests: "",
  }));
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<FormValues | null>(null);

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
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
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

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSummary({
        ...values,
        fullName: sanitizeText(values.fullName),
        email: values.email.trim(),
        phone: sanitizeText(values.phone),
        requests: sanitizeText(values.requests),
      });
    }, 350);
  };

  if (submittedSummary) {
    const messageBody = [
      `Reservation Enquiry — ${siteConfig.brand.fullName}`,
      `Guest: ${submittedSummary.fullName}`,
      `Check-in: ${submittedSummary.checkIn}`,
      `Check-out: ${submittedSummary.checkOut}`,
      `Guests: ${submittedSummary.adults} Adult(s), ${submittedSummary.children} Child(ren)`,
      `Phone: ${submittedSummary.phone}`,
      `Email: ${submittedSummary.email}`,
      submittedSummary.requests ? `Requests: ${submittedSummary.requests}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      messageBody
    )}`;
    const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      `Stay Enquiry — ${submittedSummary.fullName} (${submittedSummary.checkIn})`
    )}&body=${encodeURIComponent(messageBody)}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-beige/70 border border-charcoal/15 p-8 lg:p-12 space-y-6"
      >
        <div className="inline-flex items-center gap-2.5 text-forest">
          <Check className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          <span className="text-xs tracking-[0.18em] uppercase font-medium">
            {siteConfig.contact.isDemoMode
              ? "Draft V1 Demo — Enquiry Prepared"
              : "Enquiry Ready to Send"}
          </span>
        </div>

        <h2 className="font-serif text-3xl text-charcoal">
          Thank you, {submittedSummary.fullName}.
        </h2>

        <p className="text-sm text-earth leading-relaxed max-w-xl">
          {siteConfig.contact.isDemoMode
            ? "This Draft V1 demonstration previews the reservation enquiry journey without confirming a live booking or transmitting data to a backend server. Once live resort channels are configured, guests can dispatch this request directly via WhatsApp or email."
            : "Your stay request has been formatted. Please choose your preferred channel below to send the enquiry directly to our reservations desk."}
        </p>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-y border-charcoal/10 text-sm">
          <div>
            <dt className="text-xs text-earth">Dates</dt>
            <dd className="text-charcoal font-medium mt-0.5 tabular-nums">
              {submittedSummary.checkIn} to {submittedSummary.checkOut}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-earth">Party</dt>
            <dd className="text-charcoal font-medium mt-0.5 tabular-nums">
              {submittedSummary.adults} Adult(s), {submittedSummary.children} Child(ren)
            </dd>
          </div>
          <div>
            <dt className="text-xs text-earth">Contact</dt>
            <dd className="text-charcoal mt-0.5">
              {submittedSummary.email} · {submittedSummary.phone}
            </dd>
          </div>
          {submittedSummary.requests && (
            <div>
              <dt className="text-xs text-earth">Special Requests</dt>
              <dd className="text-charcoal mt-0.5">{submittedSummary.requests}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3 text-sm font-medium hover:bg-forest-deep transition-colors"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Preview WhatsApp Dispatch</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-75" strokeWidth={1.5} aria-hidden="true" />
          </a>

          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 border border-charcoal/25 text-charcoal px-6 py-3 text-sm font-medium hover:bg-beige transition-colors"
          >
            <Mail className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Preview Email Dispatch</span>
          </a>

          <button
            type="button"
            onClick={() => setSubmittedSummary(null)}
            className="text-sm text-earth underline underline-offset-4 hover:text-charcoal ml-auto"
          >
            Edit enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {siteConfig.contact.isDemoMode && (
        <div className="bg-parchment/80 border-l-2 border-gold px-5 py-3.5 text-xs text-earth leading-relaxed">
          <strong className="text-charcoal font-medium">Preview Enquiry Mode:</strong>{" "}
          Validates dates and prepares your formatted WhatsApp or email request without confirming a live booking.
        </div>
      )}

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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
            className="w-full bg-ivory border border-charcoal/20 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "Adult" : "Adults"}
              </option>
            ))}
          </select>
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
            className="w-full bg-ivory border border-charcoal/20 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
          >
            {[0, 1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "Child" : "Children"}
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
          placeholder="+91 98000 00000"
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

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center bg-forest text-ivory px-8 py-3.5 text-sm font-medium tracking-wide hover:bg-forest-deep transition-colors disabled:opacity-60"
      >
        {isSubmitting ? "Preparing Enquiry..." : "Request Reservation"}
      </button>
    </form>
  );
}
