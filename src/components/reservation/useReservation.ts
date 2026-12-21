"use client";

import { useContext } from "react";
import { ReservationContext } from "./ReservationProvider";

export function useReservation() {
  const ctx = useContext(ReservationContext);
  if (!ctx) {
    throw new Error("useReservation must be used within a ReservationProvider");
  }
  return ctx;
}
