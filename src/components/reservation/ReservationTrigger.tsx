"use client";

import { useReservation } from "./useReservation";
import type { ReservationPrefill } from "./types";

interface ReservationTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  prefill?: ReservationPrefill;
  onBeforeOpen?: () => void;
}

export function ReservationTrigger({
  prefill,
  onBeforeOpen,
  type = "button",
  children,
  ...rest
}: ReservationTriggerProps) {
  const { openReservation } = useReservation();

  return (
    <button
      type={type}
      {...rest}
      onClick={() => {
        onBeforeOpen?.();
        openReservation(prefill);
      }}
    >
      {children}
    </button>
  );
}
