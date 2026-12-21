"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ReservationFlowCard } from "@/components/reservation/ReservationModal";
import {
  DEFAULT_RESERVATION_DRAFT,
  type ReservationDraft,
  type ReservationStep,
} from "@/components/reservation/types";

export function ReservationInlineHost() {
  const searchParams = useSearchParams();
  const [draft, setDraft] = useState<ReservationDraft>(() => ({
    ...DEFAULT_RESERVATION_DRAFT,
    checkIn: searchParams.get("checkIn") || "",
    checkOut: searchParams.get("checkOut") || "",
    adults: Math.max(1, Number(searchParams.get("adults") || "2") || 2),
    children: Math.max(0, Number(searchParams.get("children") || "0") || 0),
  }));
  const [step, setStep] = useState<ReservationStep>(1);

  return (
    <ReservationFlowCard
      inline
      draft={draft}
      step={step}
      onUpdateDraft={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
      onSetStep={setStep}
    />
  );
}
