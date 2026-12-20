"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Star } from "lucide-react";
import { accommodations, mediaAssets } from "@/config/content";
import { ResortHighlights } from "./ResortHighlights";

interface SampleReview {
  id: string;
  stars: 5 | 4 | 3;
  headline: string;
  body: string;
}

const sampleReviews: SampleReview[] = [
  {
    id: "rev-1",
    stars: 5,
    headline: "A peaceful escape",
    body: "A quiet forest setting, comfortable accommodation and a refreshing break from everyday life.",
  },
  {
    id: "rev-2",
    stars: 5,
    headline: "Beautifully close to nature",
    body: "A welcoming atmosphere surrounded by greenery, with a lovely sense of privacy and tranquillity.",
  },
  {
    id: "rev-3",
    stars: 5,
    headline: "A refreshing weekend retreat",
    body: "The peaceful surroundings and relaxed atmosphere make this an appealing place to unwind.",
  },
  {
    id: "rev-4",
    stars: 4,
    headline: "Perfect for slowing down",
    body: "A charming nature-focused retreat with comfortable spaces and a relaxing setting.",
  },
  {
    id: "rev-5",
    stars: 4,
    headline: "A lovely woodland experience",
    body: "Beautiful greenery and inviting outdoor spaces, with room for a few additional amenities.",
  },
  {
    id: "rev-6",
    stars: 4,
    headline: "Quiet and comfortable",
    body: "An enjoyable setting for a short escape, especially for visitors who appreciate peace and nature.",
  },
  {
    id: "rev-7",
    stars: 3,
    headline: "A simple forest getaway",
    body: "An attractive natural setting, although additional recreational facilities would enhance the experience.",
  },
  {
    id: "rev-8",
    stars: 3,
    headline: "A pleasant place to disconnect",
    body: "Ideal for a quiet break, with opportunities to improve the overall range of guest experiences.",
  },
];

export function DiscoverVanalyaSection() {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const totalReviews = sampleReviews.length;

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

  // Auto-flip sample reviews every 2 seconds (pauses on hover/focus/reduced-motion)
  useEffect(() => {
    if (isPaused) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setReviewIdx((i) => (i + 1) % totalReviews);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isPaused, totalReviews]);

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
      setReviewIdx((i) =>
        direction === "left"
          ? (i - 1 + totalReviews) % totalReviews
          : (i + 1) % totalReviews
      );
    }
  }, [totalReviews]);

  const activeReview = sampleReviews[reviewIdx] ?? sampleReviews[0];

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

          {/* Center Lime-Green Review Box (180-deg Flip Every 2s, No Pause/Play Inside) */}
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
              key={activeReview.id}
              className="h-full rounded-2xl bg-[#CEED59] text-[#10110E] p-7 lg:p-8 flex flex-col justify-between shadow-sm animate-review-flip"
            >
              <div className="flex items-center justify-between gap-3">
                <Quote className="w-5 h-5 text-[#10110E]/60 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`${activeReview.stars} out of 5 stars (sample preview)`}
                >
                  {Array.from({ length: 5 }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className={`w-3.5 h-3.5 transition-opacity duration-300 ${
                        sIdx < activeReview.stars
                          ? "fill-[#10110E] text-[#10110E]"
                          : "text-[#10110E]/25"
                      }`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <div className="my-5 space-y-2.5 min-h-[135px] flex flex-col justify-center">
                <h3 className="font-serif text-2xl lg:text-[1.7rem] font-semibold leading-tight text-[#10110E]">
                  “{activeReview.headline}”
                </h3>
                <p className="text-sm text-[#10110E]/85 leading-relaxed">
                  {activeReview.body}
                </p>
              </div>

              <div className="pt-4 border-t border-[#10110E]/15 flex items-center justify-between gap-2">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#10110E]/80">
                  Sample Review · Preview
                </p>
                <p className="text-[11px] text-[#10110E]/70 tabular-nums">
                  {reviewIdx + 1} / {totalReviews}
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
