"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { experiences, mediaAssets } from "@/config/content";

interface WildExperienceSlide {
  id: string;
  shortLabel: string;
  tag: string;
  title: string;
  description: string;
  gradientStyle: string;
  image: { src: string; alt: string };
}

const wildSlides: WildExperienceSlide[] = [
  {
    id: "wild-walks",
    shortLabel: "Forest Walks",
    tag: "Morning Trails",
    title: "Forest Walks",
    description:
      "Follow quiet sal and haldu pathways with a naturalist as morning mist lifts across the Shiwalik foothills.",
    gradientStyle:
      "linear-gradient(155deg, #4E5E3E 0%, #39482F 50%, #2A3623 100%)",
    image: experiences[2].image,
  },
  {
    id: "wild-birding",
    shortLabel: "Birdwatching",
    tag: "Avian Ecology",
    title: "Birdwatching",
    description:
      "Observe hornbills, kingfishers, and migratory woodland species along mature canopy edges at first light.",
    gradientStyle:
      "linear-gradient(155deg, #526457 0%, #3B4C41 50%, #2A3830 100%)",
    image: mediaAssets.intro,
  },
  {
    id: "wild-rajaji",
    shortLabel: "Rajaji Park",
    tag: "Wildlife Corridor",
    title: "Rajaji National Park",
    description:
      "Guided drives through seasonal riverbeds and open chaur grasslands bordering one of northern India's richest reserves.",
    gradientStyle:
      "linear-gradient(155deg, #6E5A3E 0%, #52422C 50%, #3B2F20 100%)",
    image: mediaAssets.hero,
  },
  {
    id: "wild-pool",
    shortLabel: "Poolside",
    tag: "Twilight Stillness",
    title: "Poolside Relaxation",
    description:
      "Unwind beside still plunge waters overlooking the forested valley as dusk settles over the hills.",
    gradientStyle:
      "linear-gradient(155deg, #465B5B 0%, #324546 50%, #243335 100%)",
    image: mediaAssets.cinematic,
  },
  {
    id: "wild-dining",
    shortLabel: "Forest Dining",
    tag: "Seasonal Table",
    title: "Forest Dining",
    description:
      "Lantern-lit regional dining and quiet afternoon tea beneath mature woodland canopies.",
    gradientStyle:
      "linear-gradient(155deg, #634B36 0%, #4A3727 50%, #35271C 100%)",
    image: experiences[3].image,
  },
];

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
      {/* Mid-Tone Dynamic Experience Gradient (fades seamlessly into #FAF6E7 at top & bottom) */}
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
        {/* Header Row with Minimal Circular Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#CEED59] font-medium">
              Experiences in the Wild
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal tracking-tight leading-[1.06] text-[#FAF6E7]">
              Nature has more to offer.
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

        {/* Asymmetrical 3-Proportion Editorial Gallery — Visible Scrollbar on Mobile/Tablet */}
        <div
          ref={trackRef}
          className="wild-scrollbar flex lg:grid lg:grid-cols-12 gap-6 lg:gap-7 items-start overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-5 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0"
        >
          {/* Column 1: Large Portrait Feature (Text Above, Large Portrait Below) */}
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
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#10110E]/30 shadow-lg">
              <Image
                key={primary.image.src}
                src={primary.image.src}
                alt={primary.image.alt}
                fill
                sizes="(max-width: 1024px) 78vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </article>

          {/* Column 2: Medium Square/Portrait (Image Above, Text Below) */}
          <article className="w-[72vw] max-w-[310px] shrink-0 snap-center lg:w-auto lg:max-w-none lg:col-span-4 space-y-5 pt-6 lg:pt-8">
            <div className="relative aspect-[4/4.5] rounded-2xl overflow-hidden bg-[#10110E]/30 shadow-lg">
              <Image
                key={secondary.image.src}
                src={secondary.image.src}
                alt={secondary.image.alt}
                fill
                sizes="(max-width: 1024px) 72vw, 33vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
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

          {/* Column 3: Compact Landscape/Square (Text Above, Image Below) */}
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
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#10110E]/30 shadow-lg">
              <Image
                key={tertiary.image.src}
                src={tertiary.image.src}
                alt={tertiary.image.alt}
                fill
                sizes="(max-width: 1024px) 66vw, 25vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="pt-2">
              <Link
                href="/experiences"
                className="text-xs tracking-wider uppercase font-medium text-[#CEED59] underline underline-offset-8 decoration-1 hover:text-[#FAF6E7]"
              >
                Explore all experiences
              </Link>
            </div>
          </article>
        </div>

        {/* 5 Experience Selector Buttons Below Pictures */}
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
      </div>
    </section>
  );
}
