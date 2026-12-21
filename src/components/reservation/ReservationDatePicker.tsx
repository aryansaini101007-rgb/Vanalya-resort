"use client";

import { useMemo, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import {
  formatShortDate,
  getIndiaTodayIso,
  parseIsoDate,
  toIsoDate,
} from "./types";

interface ReservationDatePickerProps {
  checkIn: string;
  checkOut: string;
  onChange: (nextCheckIn: string, nextCheckOut: string) => void;
  error?: string;
}

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function ReservationDatePicker({
  checkIn,
  checkOut,
  onChange,
  error,
}: ReservationDatePickerProps) {
  const todayIso = useMemo(() => getIndiaTodayIso(), []);
  const todayDate = useMemo(() => parseIsoDate(todayIso) ?? new Date(), [todayIso]);

  const initialView = useMemo(() => {
    const base = parseIsoDate(checkIn) ?? todayDate;
    return { year: base.getUTCFullYear(), month: base.getUTCMonth() };
  }, [checkIn, todayDate]);

  const [viewYear, setViewYear] = useState(initialView.year);
  const [viewMonth, setViewMonth] = useState(initialView.month);
  const [hoveredIso, setHoveredIso] = useState<string>("");

  const minYear = todayDate.getUTCFullYear();
  const minMonth = todayDate.getUTCMonth();
  const canGoPrev = viewYear > minYear || (viewYear === minYear && viewMonth > minMonth);

  const goPrevMonth = () => {
    if (!canGoPrev) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const monthLabel = useMemo(() => {
    return new Date(Date.UTC(viewYear, viewMonth, 1)).toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  }, [viewYear, viewMonth]);

  // Build Monday-first calendar cells
  const cells = useMemo(() => {
    const firstDay = new Date(Date.UTC(viewYear, viewMonth, 1));
    // JS getUTCDay(): Sun=0..Sat=6 → convert to Mon=0..Sun=6
    const leadingEmpty = (firstDay.getUTCDay() + 6) % 7;
    const daysInMonth = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
    const list: Array<string | null> = [];
    for (let i = 0; i < leadingEmpty; i++) list.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      list.push(toIsoDate(viewYear, viewMonth, d));
    }
    return list;
  }, [viewYear, viewMonth]);

  const handleSelectDate = (iso: string) => {
    if (iso < todayIso) return;
    // Start a fresh selection if none selected, both selected, or clicking before/equal checkIn
    if (!checkIn || (checkIn && checkOut) || iso <= checkIn) {
      onChange(iso, "");
      return;
    }
    // Otherwise iso > checkIn → set check-out
    onChange(checkIn, iso);
  };

  const effectiveEnd = checkOut || (checkIn && hoveredIso > checkIn ? hoveredIso : "");

  return (
    <div className="space-y-4">
      {/* Side-by-side Check-in & Check-out Summary Fields */}
      <div className="grid grid-cols-2 gap-3">
        <div
          className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 sm:px-4 sm:py-3 transition-colors ${
            !checkIn || (checkIn && checkOut)
              ? "border-[#103B25] bg-[#FAF7EF]"
              : "border-[#AAB69E] bg-[#FAF7EF]"
          }`}
        >
          <div className="min-w-0">
            <p className="text-[10px] tracking-[0.16em] uppercase text-[#596455]">
              Check-in
            </p>
            <p
              className={`text-sm font-semibold truncate mt-0.5 tabular-nums ${
                checkIn ? "text-[#172C20]" : "text-[#596455]/75 font-normal"
              }`}
            >
              {checkIn ? formatShortDate(checkIn) : "Select date"}
            </p>
          </div>
          <Calendar className="w-4 h-4 text-[#103B25] shrink-0" strokeWidth={1.6} aria-hidden="true" />
        </div>

        <div
          className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 sm:px-4 sm:py-3 transition-colors ${
            checkIn && !checkOut
              ? "border-[#103B25] bg-[#FAF7EF]"
              : "border-[#AAB69E] bg-[#FAF7EF]"
          }`}
        >
          <div className="min-w-0">
            <p className="text-[10px] tracking-[0.16em] uppercase text-[#596455]">
              Check-out
            </p>
            <p
              className={`text-sm font-semibold truncate mt-0.5 tabular-nums ${
                checkOut ? "text-[#172C20]" : "text-[#596455]/75 font-normal"
              }`}
            >
              {checkOut ? formatShortDate(checkOut) : "Select date"}
            </p>
          </div>
          <Calendar className="w-4 h-4 text-[#103B25] shrink-0" strokeWidth={1.6} aria-hidden="true" />
        </div>
      </div>

      {/* Inline Custom Calendar */}
      <div
        role="group"
        aria-label="Select check-in and check-out dates"
        onMouseLeave={() => setHoveredIso("")}
        className="pt-1 select-none"
      >
        <div className="flex items-center justify-between px-1 mb-3">
          <button
            type="button"
            onClick={goPrevMonth}
            disabled={!canGoPrev}
            aria-label="Previous month"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#172C20] hover:bg-[#E3EBD9] transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#103B25]"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <p className="font-serif text-lg sm:text-xl font-medium text-[#172C20]">
            {monthLabel}
          </p>

          <button
            type="button"
            onClick={goNextMonth}
            aria-label="Next month"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#172C20] hover:bg-[#E3EBD9] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#103B25]"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 mb-1.5">
          {WEEKDAYS.map((day) => (
            <span
              key={day}
              className="text-center text-[11px] font-medium text-[#596455] py-1"
            >
              {day}
            </span>
          ))}
        </div>

        {/* 7-Column Days Grid */}
        <div className="grid grid-cols-7 gap-y-1">
          {cells.map((iso, idx) => {
            if (!iso) {
              return <span key={`empty-${idx}`} aria-hidden="true" />;
            }

            const dayNum = Number(iso.slice(8, 10));
            const isPast = iso < todayIso;
            const isToday = iso === todayIso;
            const isStart = iso === checkIn;
            const isEnd = iso === effectiveEnd && effectiveEnd > checkIn;
            const isInRange =
              Boolean(checkIn && effectiveEnd) && iso > checkIn && iso < effectiveEnd;

            const showRangeBandLeft = isInRange || isEnd;
            const showRangeBandRight = isInRange || (isStart && Boolean(effectiveEnd));

            return (
              <div
                key={iso}
                className="relative flex items-center justify-center h-10"
              >
                {/* Continuous light sage range background */}
                {(showRangeBandLeft || showRangeBandRight) && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0.5 bg-[#E3EBD9] pointer-events-none ${
                      showRangeBandLeft && showRangeBandRight
                        ? "inset-x-0"
                        : showRangeBandLeft
                        ? "left-0 right-1/2"
                        : "left-1/2 right-0"
                    }`}
                  />
                )}

                <button
                  type="button"
                  disabled={isPast}
                  onClick={() => handleSelectDate(iso)}
                  onMouseEnter={() => !isPast && setHoveredIso(iso)}
                  aria-label={formatShortDate(iso)}
                  aria-pressed={isStart || isEnd}
                  className={`relative z-10 w-9 h-9 rounded-full text-sm tabular-nums transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#103B25] ${
                    isPast
                      ? "text-[#596455]/35 cursor-not-allowed"
                      : isStart || isEnd
                      ? "bg-[#103B25] text-[#FAF7EF] font-semibold shadow-xs"
                      : isInRange
                      ? "text-[#172C20] font-medium hover:bg-[#103B25]/12"
                      : isToday
                      ? "border border-[#103B25]/60 text-[#103B25] font-semibold hover:bg-[#E3EBD9]"
                      : "text-[#172C20] hover:bg-[#E3EBD9]"
                  }`}
                >
                  {dayNum}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs text-red-800 pt-0.5">
          {error}
        </p>
      )}
    </div>
  );
}
