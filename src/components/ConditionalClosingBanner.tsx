"use client";

import { usePathname } from "next/navigation";
import { ClosingEscapeCta } from "@/components/ClosingEscapeCta";

/**
 * Renders the shared promotional sunset booking banner on all pages
 * except /privacy-policy and /terms (per approved legal PDFs).
 */
export function ConditionalClosingBanner() {
  const pathname = usePathname();
  if (pathname === "/privacy-policy" || pathname === "/terms") return null;
  return <ClosingEscapeCta />;
}
