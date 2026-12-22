import { calculateNights } from "@/lib/whatsapp";

export const ACCOMMODATION_OPTIONS = [
  "Help me choose",
  "The Canopy Villas",
  "Riverstone Pavilions",
] as const;

export type AccommodationOption = (typeof ACCOMMODATION_OPTIONS)[number];

export const PICKUP_OPTIONS = [
  "Not required",
  "I’d like pickup information",
] as const;

export type PickupOption = (typeof PICKUP_OPTIONS)[number];

export interface ReservationDraft {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomType: AccommodationOption;
  pickupAssistance: PickupOption;
  fullName: string;
  requests: string;
}

export interface ReservationPrefill {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  roomType?: AccommodationOption | string;
  pickupAssistance?: PickupOption;
  experienceInterest?: string;
}

export type ReservationStep = 1 | 2;

export const DEFAULT_RESERVATION_DRAFT: ReservationDraft = {
  checkIn: "",
  checkOut: "",
  adults: 2,
  children: 0,
  roomType: "Help me choose",
  pickupAssistance: "Not required",
  fullName: "",
  requests: "",
};

/**
 * Adds a number of calendar days to a YYYY-MM-DD string in UTC.
 */
export function addDaysIso(iso: string, days: number): string {
  const date = parseIsoDate(iso);
  if (!date) return iso;
  date.setUTCDate(date.getUTCDate() + days);
  return toIsoDate(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

/**
 * Returns today's date as YYYY-MM-DD in India Standard Time (Asia/Kolkata).
 */
export function getIndiaTodayIso(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === "year")?.value ?? "2026";
  const m = parts.find((p) => p.type === "month")?.value ?? "01";
  const d = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${y}-${m}-${d}`;
}

export function parseIsoDate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const date = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  );
  return Number.isNaN(date.getTime()) ? null : date;
}

export function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

/**
 * Formats YYYY-MM-DD as "18 Jan 2027".
 */
export function formatShortDate(iso: string): string {
  const date = parseIsoDate(iso);
  if (!date) return "";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Formats a compact range like "18–20 Jan 2027" or "28 Dec 2026 – 2 Jan 2027".
 */
export function formatCompactRange(checkIn: string, checkOut: string): string {
  const start = parseIsoDate(checkIn);
  const end = parseIsoDate(checkOut);
  if (!start || !end) return formatShortDate(checkIn) || formatShortDate(checkOut);

  const sameYear = start.getUTCFullYear() === end.getUTCFullYear();
  const sameMonth = sameYear && start.getUTCMonth() === end.getUTCMonth();

  if (sameMonth) {
    const monthYear = end.toLocaleDateString("en-GB", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
    return `${start.getUTCDate()}–${end.getUTCDate()} ${monthYear}`;
  }

  if (sameYear) {
    const s = start.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    });
    return `${s} – ${formatShortDate(checkOut)}`;
  }

  return `${formatShortDate(checkIn)} – ${formatShortDate(checkOut)}`;
}

/**
 * Builds the live summary string:
 * e.g. "2 nights · 2 adults · 1 child" or "2 adults" before dates are picked.
 * Never displays default durations before dates exist or zero-value children.
 */
export function formatLiveSummary(
  checkIn: string,
  checkOut: string,
  adults: number,
  children: number
): string {
  const parts: string[] = [];
  const nights = calculateNights(checkIn, checkOut);
  if (nights !== null) {
    parts.push(`${nights} ${nights === 1 ? "night" : "nights"}`);
  }
  parts.push(`${adults} ${adults === 1 ? "adult" : "adults"}`);
  if (children > 0) {
    parts.push(`${children} ${children === 1 ? "child" : "children"}`);
  }
  return parts.join("  ·  ");
}
