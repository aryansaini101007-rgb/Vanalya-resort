"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { ReservationModal } from "./ReservationModal";
import {
  ACCOMMODATION_OPTIONS,
  DEFAULT_RESERVATION_DRAFT,
  type AccommodationOption,
  type ReservationDraft,
  type ReservationPrefill,
  type ReservationStep,
} from "./types";

function normalizeRoomType(raw?: string): AccommodationOption {
  if (!raw) return "Help me choose";
  if ((ACCOMMODATION_OPTIONS as readonly string[]).includes(raw)) {
    return raw as AccommodationOption;
  }
  return "Help me choose";
}

interface ReservationContextValue {
  isOpen: boolean;
  draft: ReservationDraft;
  step: ReservationStep;
  openReservation: (prefill?: ReservationPrefill) => void;
  closeReservation: () => void;
  updateDraft: (patch: Partial<ReservationDraft>) => void;
  setStep: (step: ReservationStep) => void;
}

export const ReservationContext = createContext<ReservationContextValue | null>(
  null
);

export function ReservationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState<ReservationDraft>(
    DEFAULT_RESERVATION_DRAFT
  );
  const [step, setStep] = useState<ReservationStep>(1);

  const savedScrollYRef = useRef(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openReservation = useCallback((prefill?: ReservationPrefill) => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    // Every fresh enquiry starts cleanly at Step 1 with stale guest details cleared.
    const nextDraft: ReservationDraft = {
      ...DEFAULT_RESERVATION_DRAFT,
      ...(prefill?.checkIn ? { checkIn: prefill.checkIn } : {}),
      ...(prefill?.checkOut ? { checkOut: prefill.checkOut } : {}),
      adults:
        prefill?.adults !== undefined && prefill.adults >= 1
          ? prefill.adults
          : DEFAULT_RESERVATION_DRAFT.adults,
      children:
        prefill?.children !== undefined && prefill.children >= 0
          ? prefill.children
          : 0,
      roomType: normalizeRoomType(prefill?.roomType),
      pickupAssistance: prefill?.pickupAssistance ?? "Not required",
      requests: prefill?.experienceInterest?.trim() ?? "",
    };

    setDraft(nextDraft);
    setStep(1);
    setIsOpen(true);
  }, []);

  const closeReservation = useCallback(() => {
    setIsOpen(false);
  }, []);

  const updateDraft = useCallback((patch: Partial<ReservationDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  // Robust cross-browser background scroll lock + Lenis pause + inert background
  useEffect(() => {
    if (!isOpen) return;

    const body = document.body;
    const html = document.documentElement;
    const scrollY = window.scrollY;
    savedScrollYRef.current = scrollY;

    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevBodyWidth = body.style.width;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;
    const prevHtmlOverflow = html.style.overflow;

    // Pause Lenis smooth scrolling while modal is open
    window.__vanalyaLenis?.stop();

    // Lock background without jumping or shifting layout
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Make underlying app inert so background links/buttons cannot receive focus/clicks
    const appShell = document.getElementById("vanalya-app-shell");
    appShell?.setAttribute("inert", "");

    return () => {
      appShell?.removeAttribute("inert");

      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;
      body.style.paddingRight = prevBodyPaddingRight;

      window.scrollTo({ top: savedScrollYRef.current, behavior: "instant" });
      window.__vanalyaLenis?.scrollTo(savedScrollYRef.current, { immediate: true });
      window.__vanalyaLenis?.start();

      // Restore keyboard focus to the trigger button
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  const contextValue = useMemo<ReservationContextValue>(
    () => ({
      isOpen,
      draft,
      step,
      openReservation,
      closeReservation,
      updateDraft,
      setStep,
    }),
    [isOpen, draft, step, openReservation, closeReservation, updateDraft]
  );

  return (
    <ReservationContext.Provider value={contextValue}>
      <div id="vanalya-app-shell" className="min-h-dvh flex flex-col">
        {children}
      </div>

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <ReservationModal
            isOpen={isOpen}
            draft={draft}
            step={step}
            onUpdateDraft={updateDraft}
            onSetStep={setStep}
            onClose={closeReservation}
          />,
          document.body
        )}
    </ReservationContext.Provider>
  );
}
