"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Droplets } from "lucide-react";
import { mediaAssets } from "@/config/content";

interface WildExperienceSlide {
  id: string;
  shortLabel: string;
  tag: string;
  title: string;
  description: string;
  gradientStyle: string;
  image?: { src: string; alt: string };
}

const wildSlides: WildExperienceSlide[] = [
  {
    id: "wild-waterfall",
    shortLabel: "Waterfall",
    tag: "SEASONAL ACCESS",
    title: "Visit the Waterfall",
    description:
      "Listen to the water, feel the cool forest air and take a moment away from everything. Access is seasonal, so ask our team about conditions for your dates.",
    gradientStyle:
      "linear-gradient(155deg, #2B4C48 0%, #1E3A37 50%, #152826 100%)",
    image: {
      src: "/assets/images/resort/vanalya-seasonal-waterfall.webp",
      alt: "Natural tiered forest waterfall surrounded by mossy boulders and green canopy in the Shiwalik foothills",
    },
  },
  {
    id: "wild-walks",
    shortLabel: "Forest Walks",
    tag: "UNDER THE TREES",
    title: "Forest Walks",
    description:
      "Explore quiet woodland trails, pause beside forest streams and take in the beauty of nature. Access is subject to seasonal conditions.",
    gradientStyle:
      "linear-gradient(155deg, #4E5E3E 0%, #39482F 50%, #2A3623 100%)",
    image: {
      src: "/assets/images/family/vanalya-family-waterfall-stream.webp",
      alt: "Visiting family waving together beside mossy rocks and a forest stream at Vanalya Farm Stay",
    },
  },
  {
    id: "wild-birding",
    shortLabel: "Birdwatching",
    tag: "FIRST LIGHT",
    title: "Birdwatching",
    description:
      "Listen to the forest wake up and see what birds the morning brings.",
    gradientStyle:
      "linear-gradient(155deg, #526457 0%, #3B4C41 50%, #2A3830 100%)",
    image: mediaAssets.intro,
  },
  {
    id: "wild-rajaji",
    shortLabel: "Rajaji Park",
    tag: "INTO THE WILD",
    title: "Rajaji National Park",
    description:
      "Discover the forests and wildlife of Rajaji with a visit to the park.",
    gradientStyle:
      "linear-gradient(155deg, #6E5A3E 0%, #52422C 50%, #3B2F20 100%)",
    image: mediaAssets.hero,
  },
  {
    id: "wild-pool",
    shortLabel: "Poolside",
    tag: "BY THE WATER",
    title: "Poolside Relaxation",
    description:
      "Take a refreshing swim and let the afternoon unfold.",
    gradientStyle:
      "linear-gradient(155deg, #465B5B 0%, #324546 50%, #243335 100%)",
    image: mediaAssets.cinematic,
  },
  {
    id: "wild-dining",
    shortLabel: "Forest Dining",
    tag: "AROUND THE TABLE",
    title: "Forest Dining",
    description:
      "Enjoy delicious food, good company and conversations without a hurry.",
    gradientStyle:
      "linear-gradient(155deg, #634B36 0%, #4A3727 50%, #35271C 100%)",
    image: {
      src: "/assets/images/family/vanalya-family-dining-pavilion.webp",
      alt: "Family enjoying lunch around the wooden table beneath the thatched pavilion at Vanalya Farm Stay",
    },
  },
];

function SlideVisual({
  slide,
  aspectClass,
  sizes,
}: {
  slide: WildExperienceSlide;
  aspectClass: string;
  sizes: string;
}) {
  if (!slide.image) {
    return (
      <div
        className={`relative ${aspectClass} rounded-2xl overflow-hidden bg-[linear-gradient(160deg,#1F3D39_0%,#142B28_55%,#0E1F1D_100%)] border border-[#FAF6E7]/15 shadow-lg flex flex-col items-center justify-center p-8 text-center gap-4`}
      >
        <div className="w-14 h-14 rounded-full border border-[#CEED59]/45 flex items-center justify-center text-[#CEED59]">
          <Droplets className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <p className="text-[11px] tracking-[0.2em] uppercase text-[#CEED59]">
          Seasonal Access
        </p>
        <p className="font-serif text-2xl text-[#FAF6E7] leading-snug">
          Waterfall visits when conditions permit
        </p>
        <p className="text-xs text-[#FAF6E7]/70 max-w-[220px] leading-relaxed">
          Ask our team about current conditions for your travel dates.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`relative ${aspectClass} rounded-2xl overflow-hidden bg-[#10110E]/30 shadow-lg`}
    >
      <Image
        key={slide.image.src}
        src={slide.image.src}
        alt={slide.image.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 hover:scale-105"
      />
    </div>
  );
}

export function ExperiencesInWildSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const total = wildSlides.length;

  const getSlide = (offset: number) =>
    wildSlides[(activeIdx + offset) % total] ?? wildSlides[0];

  const primary = getSlide(0);
  const secondary = getSlide(1);
  const tertiary = getSlide(2);

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  return (
    <section
      aria-label="Experiences in the wild"
      className="relative bg-[#FAF6E7] text-[#FAF6E7] py-28 lg:py-36 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-all duration-700 pointer-events-none"
        style={{ background: primary.gradientStyle }}
      />
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#FAF6E7] via-[#FAF6E7]/50 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#FAF6E7] via-[#FAF6E7]/50 to-transparent pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#CEED59] font-medium">
              EXPERIENCES IN THE WILD
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal tracking-tight leading-[1.06] text-[#FAF6E7]">
              Days You Will Wish Were Longer
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous forest experience"
              className="w-11 h-11 rounded-full bg-[#FAF6E7] text-[#10110E] flex items-center justify-center hover:bg-[#CEED59] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next forest experience"
              className="w-11 h-11 rounded-full border border-[#FAF6E7]/35 text-[#FAF6E7] flex items-center justify-center hover:bg-[#CEED59] hover:text-[#10110E] hover:border-[#CEED59] transition-colors"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Asymmetrical 3-Proportion Editorial Gallery */}
        <div
          ref={trackRef}
          className="wild-scrollbar flex lg:grid lg:grid-cols-12 gap-6 lg:gap-7 items-start overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-5 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0"
        >
          {/* Column 1 */}
          <article className="w-[78vw] max-w-[340px] shrink-0 snap-center lg:w-auto lg:max-w-none lg:col-span-5 space-y-5">
            <div className="space-y-2.5">
              <span className="inline-block rounded-full border border-[#FAF6E7]/25 px-3 py-1 text-[11px] tracking-wide text-[#CEED59]">
                {primary.tag}
              </span>
              <h3 className="font-serif text-3xl font-normal text-[#FAF6E7]">
                {primary.title}
              </h3>
              <p className="text-sm text-[#FAF6E7]/85 leading-relaxed max-w-md">
                {primary.description}
              </p>
            </div>
            <SlideVisual
              slide={primary}
              aspectClass="aspect-[4/5]"
              sizes="(max-width: 1024px) 78vw, 42vw"
            />
          </article>

          {/* Column 2 */}
          <article className="w-[72vw] max-w-[310px] shrink-0 snap-center lg:w-auto lg:max-w-none lg:col-span-4 space-y-5 pt-6 lg:pt-8">
            <SlideVisual
              slide={secondary}
              aspectClass="aspect-[4/4.5]"
              sizes="(max-width: 1024px) 72vw, 33vw"
            />
            <div className="space-y-2">
              <span className="inline-block rounded-full border border-[#FAF6E7]/25 px-3 py-1 text-[11px] tracking-wide text-[#CEED59]">
                {secondary.tag}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FAF6E7]">
                {secondary.title}
              </h3>
              <p className="text-sm text-[#FAF6E7]/85 leading-relaxed">
                {secondary.description}
              </p>
            </div>
          </article>

          {/* Column 3 */}
          <article className="w-[66vw] max-w-[280px] shrink-0 snap-center lg:w-auto lg:max-w-none lg:col-span-3 space-y-5 pt-14 lg:pt-20">
            <div className="space-y-2">
              <span className="inline-block rounded-full border border-[#FAF6E7]/25 px-3 py-1 text-[11px] tracking-wide text-[#CEED59]">
                {tertiary.tag}
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#FAF6E7]">
                {tertiary.title}
              </h3>
              <p className="text-sm text-[#FAF6E7]/85 leading-relaxed">
                {tertiary.description}
              </p>
            </div>
            <SlideVisual
              slide={tertiary}
              aspectClass="aspect-square"
              sizes="(max-width: 1024px) 66vw, 25vw"
            />
            <div className="pt-2">
              <Link
                href="/experiences"
                className="text-xs tracking-wider uppercase font-medium text-[#CEED59] underline underline-offset-8 decoration-1 hover:text-[#FAF6E7]"
              >
                Explore All Experiences
              </Link>
            </div>
          </article>
        </div>

        {/* 6 Experience Selector Tabs (Waterfall First) */}
        <div
          role="tablist"
          aria-label="Choose an experience"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {wildSlides.map((slide, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={slide.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveIdx(idx);
                  trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                }}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-300 border ${
                  isSelected
                    ? "bg-[#CEED59] text-[#10110E] border-[#CEED59] shadow-sm"
                    : "bg-[#10110E]/35 text-[#FAF6E7] border-[#FAF6E7]/25 hover:border-[#CEED59]"
                }`}
              >
                {slide.shortLabel}
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-center text-xs text-[#FAF6E7]/70">
          Activities and waterfall access are subject to seasonal and weather conditions.
        </p>
      </div>
    </section>
  );
}
