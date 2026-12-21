"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Leaf } from "lucide-react";
import { accommodations, mediaAssets } from "@/config/content";
import { ResortHighlights } from "./ResortHighlights";

interface EditorialHighlight {
  id: string;
  chapter: string;
  headline: string;
  body: string;
}

const editorialHighlights: EditorialHighlight[] = [
  {
    id: "note-1",
    chapter: "Setting",
    headline: "A peaceful forest escape",
    body: "Set in Village Bukandi, 1.5 km from Vindhya Wasini Temple, surrounded by the quiet foothills of Rajaji National Park.",
  },
  {
    id: "note-2",
    chapter: "Nature",
    headline: "Waking close to wilderness",
    body: "Mornings begin with birdsong, mist drifting along the ridge, and fresh air moving beneath the canopy.",
  },
  {
    id: "note-3",
    chapter: "Privacy",
    headline: "Space to slow down",
    body: "Quiet cottages, shaded timber verandas, and open lawns designed for unhurried mornings and restful afternoons.",
  },
  {
    id: "note-4",
    chapter: "Hospitality",
    headline: "Warm, personal care",
    body: "Every stay enquiry is handled directly by the Vanalya Resort team for calm, thoughtful arrival planning.",
  },
  {
    id: "note-5",
    chapter: "Outdoors",
    headline: "Trails & open skies",
    body: "Explore natural woodland paths, quiet courtyard waters, and evening stillness away from city noise.",
  },
  {
    id: "note-6",
    chapter: "Timings",
    headline: "Unhurried arrival",
    body: "Standard check-in and check-out are at 12:00 PM (Noon). Contact our team in advance for special arrival needs.",
  },
];

export function DiscoverVanalyaSection() {
  const [noteIdx, setNoteIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const totalNotes = editorialHighlights.length;

  // Center the middle review card on mobile horizontal scroller without jumping the page
  useEffect(() => {
    const track = trackRef.current;
    const centerCard = centerCardRef.current;
    if (!track || !centerCard) return;
    if (window.innerWidth < 768) {
      const targetLeft =
        centerCard.offsetLeft - (track.clientWidth - centerCard.clientWidth) / 2;
      track.scrollLeft = Math.max(0, targetLeft);
    }
  }, []);

  // Auto-flip editorial notes every 2 seconds (pauses on hover/focus/reduced-motion)
  useEffect(() => {
    if (isPaused) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setNoteIdx((i) => (i + 1) % totalNotes);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isPaused, totalNotes]);

  const scrollTrack = useCallback((direction: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;
    if (window.innerWidth < 768) {
      const step = Math.round(track.clientWidth * 0.78);
      track.scrollBy({
        left: direction === "left" ? -step : step,
        behavior: "smooth",
      });
    } else {
      setNoteIdx((i) =>
        direction === "left"
          ? (i - 1 + totalNotes) % totalNotes
          : (i + 1) % totalNotes
      );
    }
  }, [totalNotes]);

  const activeNote = editorialHighlights[noteIdx] ?? editorialHighlights[0];

  return (
    <section
      aria-label="Discover Vanalya"
      className="bg-[#FAF6E7] text-[#10110E] py-24 lg:py-32 border-t border-[#10110E]/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <p className="text-xs tracking-[0.22em] uppercase text-[#53563B] font-medium mb-3">
            Discover Vanalya
          </p>
          <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal tracking-tight leading-[1.06] text-[#10110E]">
            Where the wilderness feels like home.
          </h2>
        </div>

        {/* 3-Box Horizontal Track (Scrollable on Mobile, 12-Col Grid on Desktop) */}
        <div
          ref={trackRef}
          className="flex md:grid md:grid-cols-12 gap-4 lg:gap-6 items-stretch overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth pb-2 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0"
        >
          {/* Left Photograph */}
          <div className="w-[78vw] max-w-[320px] md:w-auto md:max-w-none shrink-0 snap-center md:col-span-4 relative min-h-[330px] md:min-h-[350px] rounded-2xl overflow-hidden bg-[#F0DFB9] group">
            <Image
              src={mediaAssets.intro.src}
              alt={mediaAssets.intro.alt}
              fill
              sizes="(max-width: 768px) 78vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Center Lime-Green Editorial Note Card (180-deg Flip Every 2s) */}
          <div
            ref={centerCardRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            style={{ perspective: "1200px" }}
            className="w-[82vw] max-w-[340px] md:w-auto md:max-w-none shrink-0 snap-center md:col-span-4 min-h-[330px] md:min-h-[350px]"
          >
            <div
              key={activeNote.id}
              className="h-full rounded-2xl bg-[#CEED59] text-[#10110E] p-7 lg:p-8 flex flex-col justify-between shadow-sm animate-review-flip"
            >
              <div className="flex items-center justify-between gap-3">
                <Leaf className="w-5 h-5 text-[#10110E]/70 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#10110E]/75">
                  {activeNote.chapter}
                </span>
              </div>

              <div className="my-5 space-y-2.5 min-h-[135px] flex flex-col justify-center">
                <h3 className="font-serif text-2xl lg:text-[1.7rem] font-semibold leading-tight text-[#10110E]">
                  {activeNote.headline}
                </h3>
                <p className="text-sm text-[#10110E]/85 leading-relaxed">
                  {activeNote.body}
                </p>
              </div>

              <div className="pt-4 border-t border-[#10110E]/15 flex items-center justify-between gap-2">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#10110E]/80">
                  Vanalya Resort · Rishikesh
                </p>
                <p className="text-[11px] text-[#10110E]/70 tabular-nums">
                  {noteIdx + 1} / {totalNotes}
                </p>
              </div>
            </div>
          </div>

          {/* Right Photograph */}
          <div className="w-[78vw] max-w-[320px] md:w-auto md:max-w-none shrink-0 snap-center md:col-span-4 relative min-h-[330px] md:min-h-[350px] rounded-2xl overflow-hidden bg-[#F0DFB9] group">
            <Image
              src={accommodations[0].image.src}
              alt={accommodations[0].image.alt}
              fill
              sizes="(max-width: 768px) 78vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Left & Right Navigation Arrows Below All Three Boxes */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollTrack("left")}
            aria-label="Scroll left to view previous card"
            className="w-10 h-10 rounded-full border border-[#10110E]/20 text-[#10110E] flex items-center justify-center hover:bg-[#10110E] hover:text-[#CEED59] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack("right")}
            aria-label="Scroll right to view next card"
            className="w-10 h-10 rounded-full border border-[#10110E]/20 text-[#10110E] flex items-center justify-center hover:bg-[#10110E] hover:text-[#CEED59] transition-colors"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Centered Editorial Copy & Pill CTA */}
        <div className="max-w-xl mx-auto text-center mt-10 lg:mt-12 space-y-7">
          <p className="text-sm sm:text-base text-[#53563B] leading-relaxed">
            More than a place to stay—Vanalya invites you to wake to morning
            mist, walk shaded foothill trails, and spend quiet evenings
            surrounded by nature.
          </p>

          <div>
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 rounded-full bg-[#10110E] text-[#FAF6E7] pl-6 pr-2 py-2 text-sm font-medium tracking-wide hover:bg-[#53563B] transition-colors"
            >
              <span>Explore Vanalya</span>
              <span className="w-8 h-8 rounded-full bg-[#CEED59] text-[#10110E] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>

        {/* Open Editorial Row of Photorealistic 3D Resort Highlights */}
        <ResortHighlights />
      </div>
    </section>
  );
}
