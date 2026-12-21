import { siteConfig } from "@/config/site";

export interface WhatsAppBookingPayload {
  fullName?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: number | string;
  children?: number | string;
  guests?: number | string;
  accommodation?: string;
  phone?: string;
  email?: string;
  requests?: string;
}

export const GENERAL_WHATSAPP_ENQUIRY_MESSAGE = [
  `Hello ${siteConfig.brand.fullName}!`,
  "",
  "I came across your website and would like to know more",
  "about your accommodation, availability, pricing and",
  "experiences. Could you please share the details?",
  "",
  "Thank you!",
].join("\n");

export const FOOTER_WHATSAPP_MESSAGE = [
  `Hello ${siteConfig.brand.fullName}!`,
  "",
  "I would like to enquire about a stay at your property.",
  "",
  "Could you please share the available accommodation",
  "options, pricing and inclusions?",
  "",
  "Thank you!",
].join("\n");

export const DIRECTIONS_WHATSAPP_MESSAGE = [
  `Hello ${siteConfig.brand.fullName}!`,
  "",
  "I am planning to visit your property.",
  "",
  "Could you please share your exact Google Maps location",
  "and directions to reach the resort?",
  "",
  "Thank you!",
].join("\n");

/**
 * Normalizes a phone/WhatsApp number to digits only (with country code).
 */
export function sanitizePhoneNumber(raw: string): string {
  return raw.replace(/\D/g, "");
}

/**
 * Formats an ISO date string (YYYY-MM-DD) into a readable date,
 * e.g. "25 December 2026".
 */
export function formatReadableDate(isoDate?: string): string {
  if (!isoDate) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return "";
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month, day));
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Calculates the number of nights between two ISO dates (YYYY-MM-DD).
 * Returns null if dates are missing or invalid.
 */
export function calculateNights(
  checkIn?: string,
  checkOut?: string
): number | null {
  if (!checkIn || !checkOut) return null;
  const start = Date.parse(`${checkIn}T00:00:00Z`);
  const end = Date.parse(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return null;
  return Math.round((end - start) / (1000 * 60 * 60 * 24));
}

function cleanText(value?: string): string {
  if (!value) return "";
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
}

/**
 * Builds the formatted WhatsApp booking enquiry message for Vanalya Resort.
 * Omits any field that is missing or empty.
 */
export function buildWhatsAppBookingMessage(
  data: WhatsAppBookingPayload
): string {
  const details: string[] = [];

  const name = cleanText(data.fullName);
  if (name) details.push(`• Name: ${name}`);

  const checkInText = formatReadableDate(data.checkIn);
  if (checkInText) details.push(`• Check-in: ${checkInText}`);

  const checkOutText = formatReadableDate(data.checkOut);
  if (checkOutText) details.push(`• Check-out: ${checkOutText}`);

  const nights = calculateNights(data.checkIn, data.checkOut);
  if (nights !== null) {
    details.push(`• Duration: ${nights} ${nights === 1 ? "Night" : "Nights"}`);
  }

  const adultsNum =
    data.adults !== undefined && data.adults !== ""
      ? Number(data.adults)
      : null;
  const childrenNum =
    data.children !== undefined && data.children !== ""
      ? Number(data.children)
      : null;

  if (adultsNum !== null && Number.isFinite(adultsNum) && adultsNum > 0) {
    details.push(`• Adults: ${adultsNum}`);
  }
  if (childrenNum !== null && Number.isFinite(childrenNum) && childrenNum >= 0) {
    details.push(`• Children: ${childrenNum}`);
  }

  const phone = cleanText(data.phone);
  if (phone) details.push(`• Contact Number: ${phone}`);

  const email = cleanText(data.email);
  if (email) details.push(`• Email: ${email}`);

  const requests = cleanText(data.requests);
  if (requests) details.push(`• Special Requests: ${requests}`);

  const sections = [
    `Hello ${siteConfig.brand.fullName}!`,
    "",
    "I would like to enquire about a stay at your property.",
  ];

  if (details.length > 0) {
    sections.push("", "*Reservation Details*", "", ...details);
  }

  sections.push(
    "",
    "Please share the availability, pricing and inclusions for my preferred dates.",
    "",
    "Thank you!"
  );

  return sections.join("\n");
}

/**
 * Generates a WhatsApp click-to-chat URL using ONLY the primary resort number (918449999991).
 */
export function buildWhatsAppUrl(message?: string): string {
  const digits = sanitizePhoneNumber(siteConfig.contact.whatsappNumber);
  if (!message) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(GENERAL_WHATSAPP_ENQUIRY_MESSAGE);
}

export function buildFooterWhatsAppUrl(): string {
  return buildWhatsAppUrl(FOOTER_WHATSAPP_MESSAGE);
}

export function buildDirectionsWhatsAppUrl(): string {
  return buildWhatsAppUrl(DIRECTIONS_WHATSAPP_MESSAGE);
}

export function buildWhatsAppBookingUrl(data: WhatsAppBookingPayload): string {
  return buildWhatsAppUrl(buildWhatsAppBookingMessage(data));
}
