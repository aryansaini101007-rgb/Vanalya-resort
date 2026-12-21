"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ReservationTrigger } from "@/components/reservation/ReservationTrigger";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { accommodations, experiences, mediaAssets } from "@/config/content";

gsap.registerPlugin(ScrollTrigger);

interface StoryPanel {
  id: string;
  title: string;
  note: string;
  context: string;
  theme: "ivory" | "beige" | "dark";
  image: { src: string; alt: string };
}

const storyPanels: StoryPanel[] = [
  {
    id: "story-1",
    title: "Dawn Along the Canopy",
    note: "Early mornings begin with mist drifting through the sal forest and guided walks along quiet foothill trails.",
    context: "Nature & Trails · Rajaji Corridor",
    theme: "ivory",
    image: experiences[3].image,
  },
  {
    id: "story-2",
    title: "Unhurried Sanctuary",
    note: "Designed around natural timber, hand-dressed stone, and generous private verandahs that invite stillness.",
    context: "Residences · Vanalya Retreat",
    theme: "beige",
    image: accommodations[0].image,
  },
  {
    id: "story-3",
    title: "Evenings by Lantern Light",
    note: "Seasonal Uttarakhand fare served beneath the trees as the valley settles into twilight.",
    context: "Dining & Stillness · Evening",
    theme: "dark",
    image: mediaAssets.cinematic,
  },
];

export function GuestStoriesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activePanel = storyPanels[activeIdx] ?? storyPanels[0];

  return (
    <section
      ref={sectionRef}
      aria-label="Guest stories and reflections"
      className="bg-[#FAF6E7] text-[#10110E] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-7">
        {/* Main Cinematic Photographic Storytelling Panel */}
        <div className="relative min-h-[440px] sm:min-h-[510px] rounded-2xl overflow-hidden bg-[#10110E] text-[#FAF6E7] flex flex-col justify-between p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(16,17,14,0.16)]">
          {/* Parallax + Crossfade Image Layer */}
          <div
            ref={bgParallaxRef}
            aria-hidden="true"
            className="absolute -inset-y-10 inset-x-0 pointer-events-none"
          >
            {storyPanels.map((panel, idx) => (
              <Image
                key={panel.id}
                src={panel.image.src}
                alt={panel.image.alt}
                fill
                sizes="100vw"
                className={`object-cover object-center transition-all duration-1000 ease-out ${
                  idx === activeIdx
                    ? "opacity-100 scale-105"
                    : "opacity-0 scale-100"
                }`}
              />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#10110E]/60 via-[#10110E]/20 to-[#10110E]/80"
          />

          <div className="relative z-10 max-w-xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#CEED59] mb-3">
              Guest Stories
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal tracking-tight leading-[1.06]">
              Memories made in the wilderness.
            </h2>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-12">
            {/* Refined Translucent Storytelling Card */}
            <div
              key={activePanel.id}
              className="max-w-lg rounded-2xl bg-[#10110E]/65 backdrop-blur-md border border-white/15 p-6 sm:p-7 space-y-3"
            >
              <p className="text-xs tracking-[0.16em] uppercase text-[#CEED59]">
                {activePanel.context}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FAF6E7]">
                {activePanel.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#FAF6E7]/85">
                “{activePanel.note}”
              </p>
              <p className="text-[11px] text-[#FAF6E7]/65 pt-1">
                Opening Season Journal · Verified guest reviews will be published here after launch.
              </p>
            </div>

            <ReservationTrigger
              className="group inline-flex items-center gap-3 rounded-full bg-[#FAF6E7] text-[#10110E] pl-5 pr-2 py-2 text-xs font-medium tracking-wide self-start lg:self-end hover:bg-[#CEED59] transition-colors"
            >
              <span>Share Your Dates</span>
              <span className="w-7 h-7 rounded-full bg-[#10110E] text-[#CEED59] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </ReservationTrigger>
          </div>
        </div>

        {/* 3 Bespoke Supporting Storytelling Cards — Horizontal across all devices */}
        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
          {storyPanels.map((panel, idx) => {
            const isSelected = idx === activeIdx;
            const innerBg =
              panel.theme === "dark"
                ? "bg-[#10110E] text-[#FAF6E7]"
                : panel.theme === "beige"
                ? "bg-[#F0DFB9] text-[#10110E]"
                : "bg-[#FFFDF8] text-[#10110E]";

            return (
              <div
                key={panel.id}
                className={`w-[80vw] max-w-[320px] md:w-auto md:max-w-none shrink-0 snap-center rounded-[20px] transition-all duration-300 ${
                  isSelected
                    ? "p-[2px] stay-card-gradient-border -translate-y-1 shadow-[0_20px_45px_rgba(16,17,14,0.14)]"
                    : "p-[1px] bg-[#10110E]/12 hover:-translate-y-0.5 shadow-sm"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`w-full h-full text-left rounded-[18px] p-6 sm:p-7 flex flex-col justify-between min-h-[220px] transition-colors ${innerBg}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <span
                        className={`block text-[11px] tracking-[0.16em] uppercase ${
                          panel.theme === "dark" ? "text-[#CEED59]" : "text-[#53563B]"
                        }`}
                      >
                        {panel.context}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold leading-snug">
                        {panel.title}
                      </h3>
                    </div>

                    {/* Miniature Photographic Preview */}
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-current/15">
                      <Image
                        src={panel.image.src}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <p
                      className={`text-sm leading-relaxed ${
                        panel.theme === "dark" ? "text-[#FAF6E7]/80" : "text-[#53563B]"
                      }`}
                    >
                      {panel.note}
                    </p>
                    <span
                      className={`inline-block text-[11px] tracking-wider uppercase font-medium ${
                        isSelected
                          ? panel.theme === "dark"
                            ? "text-[#CEED59]"
                            : "text-[#10110E]"
                          : "opacity-55"
                      }`}
                    >
                      {isSelected ? "Active Story" : "Select Story"}
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
