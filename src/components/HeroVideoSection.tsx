"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Calendar, Users } from "lucide-react";
import gsap from "gsap";
import { heroVideoConfig } from "@/config/content";
import { MobileForestEngraving } from "./MobileForestEngraving";
import { useReservation } from "./reservation/useReservation";
import { addDaysIso, getIndiaTodayIso } from "./reservation/types";

export function HeroVideoSection() {
  const { openReservation } = useReservation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLFormElement>(null);

  const [deviceVariant, setDeviceVariant] = useState<"mobile" | "desktop" | null>(
    null
  );
  const [shouldSkipAutoplay, setShouldSkipAutoplay] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const today = useMemo(() => getIndiaTodayIso(), []);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [dateError, setDateError] = useState("");

  const minCheckOut = checkIn ? addDaysIso(checkIn, 1) : addDaysIso(today, 1);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setDeviceVariant(mq.matches ? "mobile" : "desktop");
      const connection = (
        navigator as Navigator & { connection?: { saveData?: boolean } }
      ).connection;
      if (reducedMq.matches || connection?.saveData) {
        setShouldSkipAutoplay(true);
      }
    };
    const frameId = window.requestAnimationFrame(update);
    mq.addEventListener("change", update);
    reducedMq.addEventListener("change", update);
    return () => {
      window.cancelAnimationFrame(frameId);
      mq.removeEventListener("change", update);
      reducedMq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (prefersReduced || connection?.saveData) {
      return;
    }

    const ctx = gsap.context(() => {
      const items = contentRef.current?.querySelectorAll("[data-hero-animate]");
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { y: 14 },
          {
            y: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
          }
        );
      }

      if (barRef.current) {
        gsap.fromTo(
          barRef.current,
          { y: 18 },
          {
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            delay: 0.1,
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!deviceVariant || shouldSkipAutoplay || videoFailed) return;
    const video = videoRef.current;
    if (!video) return;

    let isVisible = true;
    const syncPlayback = () => {
      if (isVisible && document.visibilityState === "visible") {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            // Gracefully fall back to poster when autoplay is blocked
          });
        }
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.05 }
    );

    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlayback();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [deviceVariant, shouldSkipAutoplay, videoFailed]);

  const handleAvailabilitySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (checkIn && checkIn < today) {
      setDateError("Check-in cannot be in the past.");
      return;
    }
    if (checkIn && checkOut && checkOut <= checkIn) {
      setDateError("Check-out must be after check-in.");
      return;
    }
    setDateError("");
    openReservation({
      ...(checkIn ? { checkIn } : {}),
      ...(checkOut ? { checkOut } : {}),
      adults,
      children,
    });
  };

  return (
    <section
      aria-label="Vanalya Farm Stay Hero"
      className="relative text-[#103D29] lg:text-[#F5EEDB] overflow-hidden pt-20 lg:pt-0 lg:min-h-dvh lg:flex lg:flex-col lg:justify-between bg-[radial-gradient(ellipse_at_50%_25%,#FAF9ED_0%,transparent_65%),linear-gradient(180deg,#F5F6E8_0%,#E9EED9_45%,#D8E4C5_100%)] lg:bg-none lg:bg-[#0B1C15]"
    >
      <link
        rel="preload"
        as="image"
        href={heroVideoConfig.desktopPoster}
        fetchPriority="high"
      />
      <MobileForestEngraving />
      {/*
        Desktop/Laptop (lg+): Full-screen edge-to-edge background video.
        Mobile & Tablet (< lg): Uncropped 16:9 landscape video spanning full screen width.
      */}
      <div
        className="relative w-full aspect-video lg:aspect-auto lg:absolute lg:inset-x-0 lg:top-24 lg:bottom-0 bg-[#F5F6E8] lg:bg-[#0B1C15] bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: `url(${heroVideoConfig.desktopPoster})` }}
      >
        {deviceVariant && !shouldSkipAutoplay && !videoFailed && (
          <video
            ref={videoRef}
            key={`${deviceVariant}-hero`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={
              deviceVariant === "mobile"
                ? heroVideoConfig.mobilePoster
                : heroVideoConfig.desktopPoster
            }
            onError={() => {
              setVideoFailed(true);
            }}
            className="block w-full h-full object-cover object-center scale-[1.01] lg:scale-100"
          >
            <source
              src={
                deviceVariant === "mobile"
                  ? heroVideoConfig.mobileWebm
                  : heroVideoConfig.desktopWebm
              }
              type="video/webm"
            />
            <source
              src={
                deviceVariant === "mobile"
                  ? heroVideoConfig.mobileVideo
                  : heroVideoConfig.desktopVideo
              }
              type="video/mp4"
            />
          </video>
        )}

        {/* Subtle localized dark gradient behind central headline & bottom bar only — zero muddy haze */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,28,21,0.54)_0%,rgba(11,28,21,0.22)_42%,transparent_72%)] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0B1C15]/68 to-transparent pointer-events-none"
        />

        {/* Seamless fade at bottom of mobile/tablet video — overlaps by 2px to eliminate any subpixel line */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute -bottom-[2px] inset-x-0 h-20 bg-gradient-to-t from-[#F5F6E8] via-[#F5F6E8]/75 to-transparent pointer-events-none"
        />
      </div>

      {/* Top Spacer for Desktop Fixed Navbar */}
      <div className="hidden lg:block h-24 shrink-0" aria-hidden="true" />

      {/* Centred Editorial Hero Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-5xl px-6 lg:px-10 pt-8 pb-6 lg:py-8 text-center flex flex-col items-center"
      >
        <p
          data-hero-animate
          className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#103D29] lg:text-[#FFF8E7] font-semibold lg:font-bold lg:[text-shadow:0_2px_10px_rgba(0,0,0,0.7),0_1px_3px_rgba(0,0,0,0.55)]"
        >
          RAJAJI NATIONAL PARK, UTTARAKHAND
        </p>

        <h1
          data-hero-animate
          className="mt-4 lg:mt-5 font-serif text-[clamp(2.6rem,6.6vw,6.2rem)] font-medium tracking-tight leading-[0.96] text-[#103D29] lg:text-[#FFFDF7] lg:[text-shadow:0_4px_24px_rgba(0,0,0,0.58),0_2px_6px_rgba(0,0,0,0.45)] max-w-4xl"
        >
          Where Luxury Meets Wilderness
        </h1>

        <p
          data-hero-animate
          className="mt-4 lg:mt-5 font-serif italic font-medium text-lg sm:text-xl lg:text-[1.6rem] text-[#183C2B] lg:text-[#FFF8E7] lg:[text-shadow:0_2px_14px_rgba(0,0,0,0.65),0_1px_4px_rgba(0,0,0,0.48)] max-w-2xl"
        >
          Seasonal waterfall access, a pool, forest views and the freedom to slow down.
        </p>

        <div data-hero-animate className="mt-7 lg:mt-8 flex items-center justify-center">
          <button
            type="button"
            onClick={() => openReservation()}
            className="group inline-flex items-center gap-3 rounded-full bg-[#FFF8E7] text-[#103D29] lg:bg-[#F5EEDB] lg:text-[#10291F] pl-6 pr-2 py-2 text-xs sm:text-sm font-semibold tracking-wide shadow-[0_8px_24px_rgba(16,61,41,0.12)] lg:shadow-lg hover:bg-white active:scale-[0.98] transition-all duration-300"
          >
            <span>Book Your Escape</span>
            <span className="w-8 h-8 rounded-full bg-[#103D29] text-[#FFF8E7] lg:bg-[#10291F] lg:text-[#F5EEDB] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      {/* Floating Horizontal Reservation Panel */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-10 pb-14 lg:pb-10">
        <form
          ref={barRef}
          onSubmit={handleAvailabilitySubmit}
          aria-label="Quick stay availability request"
          className="rounded-xl bg-[#10291F]/90 border border-[#B49A6D]/40 shadow-[0_20px_50px_rgba(11,28,21,0.45)] p-3 sm:p-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.9fr_auto] items-center divide-y sm:divide-y-0 lg:divide-x divide-white/15 gap-3 lg:gap-0">
            {/* Check-in */}
            <div className="px-3 py-2 flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#B49A6D] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <div className="w-full min-w-0">
                <label
                  htmlFor="hero-check-in"
                  className="block text-[10px] tracking-[0.2em] uppercase text-[#B49A6D]"
                >
                  Check-In
                </label>
                <div className="relative">
                  {!checkIn && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 flex items-center text-xs sm:text-sm text-[#F5EEDB]/80"
                    >
                      Select date
                    </span>
                  )}
                  <input
                    id="hero-check-in"
                    type="date"
                    min={today}
                    value={checkIn}
                    onClick={(e) => e.currentTarget.showPicker?.()}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      setDateError("");
                    }}
                    className={`w-full bg-transparent text-xs sm:text-sm focus:outline-none [color-scheme:dark] ${
                      checkIn ? "text-[#F5EEDB]" : "text-transparent"
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Check-out */}
            <div className="px-3 py-2 flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#B49A6D] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <div className="w-full min-w-0">
                <label
                  htmlFor="hero-check-out"
                  className="block text-[10px] tracking-[0.2em] uppercase text-[#B49A6D]"
                >
                  Check-Out
                </label>
                <div className="relative">
                  {!checkOut && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 flex items-center text-xs sm:text-sm text-[#F5EEDB]/80"
                    >
                      Select date
                    </span>
                  )}
                  <input
                    id="hero-check-out"
                    type="date"
                    min={minCheckOut}
                    value={checkOut}
                    onClick={(e) => e.currentTarget.showPicker?.()}
                    onChange={(e) => {
                      setCheckOut(e.target.value);
                      setDateError("");
                    }}
                    className={`w-full bg-transparent text-xs sm:text-sm focus:outline-none [color-scheme:dark] ${
                      checkOut ? "text-[#F5EEDB]" : "text-transparent"
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Adults & Children Counters */}
            <div className="px-3 py-2 flex items-center gap-3">
              <Users className="w-4 h-4 text-[#B49A6D] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <div className="w-full min-w-0 space-y-1">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#B49A6D]">
                  Adults & Children
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#F5EEDB]">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Decrease adults"
                      disabled={adults <= 1}
                      onClick={() => setAdults((a) => Math.max(1, a - 1))}
                      className="w-5 h-5 rounded-full border border-[#B49A6D]/60 flex items-center justify-center disabled:opacity-35 hover:bg-white/10"
                    >
                      −
                    </button>
                    <span className="tabular-nums min-w-[4.25rem] text-center">
                      {adults} {adults === 1 ? "adult" : "adults"}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase adults"
                      disabled={adults >= 30}
                      onClick={() => setAdults((a) => Math.min(30, a + 1))}
                      className="w-5 h-5 rounded-full border border-[#B49A6D]/60 flex items-center justify-center disabled:opacity-35 hover:bg-white/10"
                    >
                      +
                    </button>
                  </div>

                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Decrease children"
                      disabled={children <= 0}
                      onClick={() => setChildren((c) => Math.max(0, c - 1))}
                      className="w-5 h-5 rounded-full border border-[#B49A6D]/60 flex items-center justify-center disabled:opacity-35 hover:bg-white/10"
                    >
                      −
                    </button>
                    <span className="tabular-nums min-w-[4.25rem] text-center">
                      {children} {children === 1 ? "child" : "children"}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase children"
                      disabled={children >= 20}
                      onClick={() => setChildren((c) => Math.min(20, c + 1))}
                      className="w-5 h-5 rounded-full border border-[#B49A6D]/60 flex items-center justify-center disabled:opacity-35 hover:bg-white/10"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Request Availability Button */}
            <div className="sm:col-span-2 lg:col-span-1 lg:pl-4 pt-1 lg:pt-0">
              <button
                type="submit"
                className="w-full lg:w-auto rounded-lg bg-[#F5EEDB] text-[#10291F] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase hover:bg-white transition-colors whitespace-nowrap"
              >
                Request Availability
              </button>
            </div>
          </div>

          {dateError && (
            <p role="alert" className="mt-2 px-3 text-xs text-amber-300">
              {dateError}
            </p>
          )}
        </form>
      </div>

      {/* Seamless gradient fade from Botanical Sage mobile hero into Section 2 (#F5F1E8) */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F5F1E8] via-[#F5F1E8]/65 to-transparent pointer-events-none z-0"
      />
    </section>
  );
}
