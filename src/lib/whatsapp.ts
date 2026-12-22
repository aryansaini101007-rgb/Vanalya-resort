import { siteConfig } from "@/config/site";

export interface WhatsAppBookingPayload {
  fullName?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: number | string;
  children?: number | string;
  guests?: number | string;
  accommodation?: string;
  pickupAssistance?: string;
  experienceInterest?: string;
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

export const FOOTER_WHATSAPP_MESSAGE =
  "Hello Team Vanalya! 🌿\nI would love to plan a relaxing escape amidst the wilderness of Rajaji National Park. Could you please share your accommodation options, availability, tariffs, inclusions and curated experiences? Looking forward to discovering Vanalya!";

export const DIRECTIONS_WHATSAPP_MESSAGE =
  "Hello Vanalya Farm Stay! I’m planning a visit. Could you please share your exact Google Maps location, the recommended arrival route and available pickup options? Thank you!";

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
 * Builds the approved WhatsApp booking enquiry message from Vanalya Reservations.pdf Page 4.
 * Omits optional lines (Pickup assistance, Special requests) when blank or not requested.
 */
export function buildWhatsAppBookingMessage(
  data: WhatsAppBookingPayload
): string {
  const lines: string[] = [
    "Hello Team Vanalya! I would love to enquire about a stay.",
  ];

  const name = cleanText(data.fullName);
  if (name) lines.push(`Name: ${name}`);

  const checkInText = formatReadableDate(data.checkIn);
  if (checkInText) lines.push(`Check-in: ${checkInText}`);

  const checkOutText = formatReadableDate(data.checkOut);
  if (checkOutText) lines.push(`Check-out: ${checkOutText}`);

  const adultsNum =
    data.adults !== undefined && data.adults !== ""
      ? Number(data.adults)
      : null;
  const childrenNum =
    data.children !== undefined && data.children !== ""
      ? Number(data.children)
      : 0;

  if (adultsNum !== null && Number.isFinite(adultsNum) && adultsNum > 0) {
    const safeChildren =
      childrenNum !== null && Number.isFinite(childrenNum) && childrenNum >= 0
        ? childrenNum
        : 0;
    const adultLabel = adultsNum === 1 ? "adult" : "adults";
    const childLabel = safeChildren === 1 ? "child" : "children";
    lines.push(`Guests: ${adultsNum} ${adultLabel}, ${safeChildren} ${childLabel}`);
  }

  const accommodation = cleanText(data.accommodation) || "Help me choose";
  lines.push(`Preferred accommodation: ${accommodation}`);

  const pickup = cleanText(data.pickupAssistance);
  if (pickup && pickup !== "Not required") {
    lines.push(`Pickup assistance: ${pickup}`);
  }

  const requests = cleanText(data.requests);
  if (requests) {
    lines.push(`Special requests: ${requests}`);
  }

  lines.push("Please share availability, tariffs and inclusions. Thank you!");

  return lines.join("\n");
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
