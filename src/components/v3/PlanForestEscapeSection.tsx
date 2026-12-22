"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { mediaAssets } from "@/config/content";
import { ReservationTrigger } from "@/components/reservation/ReservationTrigger";

gsap.registerPlugin(ScrollTrigger);

function CottageSketch() {
  return (
    <svg viewBox="0 0 56 56" className="w-12 h-12" fill="none" aria-hidden="true">
      <path d="M8 28L28 12L48 28" stroke="#CEED59" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 25V44H42V25" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7" />
      <rect x="24" y="32" width="8" height="12" rx="1" stroke="#CEED59" strokeWidth="1.4" />
      <circle cx="44" cy="18" r="5" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
    </svg>
  );
}

function CalendarSketch() {
  return (
    <svg viewBox="0 0 56 56" className="w-12 h-12" fill="none" aria-hidden="true">
      <rect x="10" y="14" width="36" height="30" rx="5" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.8" />
      <path d="M10 23H46M19 10V17M37 10V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="28" cy="33" r="4.5" fill="#35583D" />
      <path d="M26 33L27.5 34.5L30.5 31.5" stroke="#CEED59" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WoodlandPathSketch() {
  return (
    <svg viewBox="0 0 56 56" className="w-12 h-12" fill="none" aria-hidden="true">
      <path
        d="M12 46C22 38 18 28 28 24C38 20 34 12 44 10"
        stroke="#CEED59"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <circle cx="44" cy="10" r="3" fill="#CEED59" />
      <path d="M14 22C14 16 20 14 22 19C18 22 14 22 14 22Z" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.7" />
      <path d="M36 42C36 36 42 34 44 39C40 42 36 42 36 42Z" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.7" />
    </svg>
  );
}

const steps = [
  {
    number: "01",
    title: "Choose Your Retreat",
    description:
      "Explore our two premium 1BHK villas and discover the space that awaits you.",
    surface: "forest" as const,
    offsetClass: "lg:mt-0",
    shapeClass: "rounded-[28px_28px_12px_36px]",
    Sketch: CottageSketch,
    href: "/accommodation",
    cta: "Explore Villas",
    opensModal: false,
  },
  {
    number: "02",
    title: "Plan with Us",
    description:
      "Share your dates and guests. Ask about rates, availability and inclusions.",
    surface: "ivory" as const,
    offsetClass: "lg:mt-10",
    shapeClass: "rounded-[36px_14px_32px_20px]",
    Sketch: CalendarSketch,
    href: "/reservations",
    cta: "Request Availability",
    opensModal: true,
  },
  {
    number: "03",
    title: "Arrive and Unwind",
    description:
      "Leave the rush behind and spend your days at the pace you choose.",
    surface: "forest" as const,
    offsetClass: "lg:mt-4",
    shapeClass: "rounded-[14px_36px_28px_24px]",
    Sketch: WoodlandPathSketch,
    href: "/experiences",
    cta: "Discover Experiences",
    opensModal: false,
  },
];

export function PlanForestEscapeSection() {
  const [activeIdx, setActiveIdx] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const trailRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (trailRef.current) {
        const len = trailRef.current.getTotalLength();
        gsap.set(trailRef.current, {
          strokeDasharray: "7 8",
          strokeDashoffset: len,
        });
        gsap.to(trailRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.9,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Plan your forest escape"
      className="relative bg-[#53563B] text-[#FAF6E7] overflow-hidden py-20 lg:py-28"
    >
      {/* Forested Hillside Background with Muted Olive Overlay */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <Image
          src={mediaAssets.hero.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#53563B]/78 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#10110E]/45 via-[#53563B]/45 to-[#10110E]/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 lg:pb-20">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.22em] uppercase text-[#CEED59]">
              Your Journey
            </p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal tracking-tight leading-[1.04]">
              Your Escape Starts Here
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#FAF6E7]/85 max-w-sm leading-relaxed">
            Choose your stay, share your dates and let us help you plan your
            time in the forest.
          </p>
        </div>

        {/* Connected Staggered Editorial Panels + Scroll-Drawn Woodland Trail */}
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1100 180"
            fill="none"
            className="hidden lg:block absolute -top-8 inset-x-6 w-[calc(100%-3rem)] h-44 pointer-events-none z-0"
          >
            <path
              ref={trailRef}
              d="M70,95 C230,30 340,145 540,105 C730,68 850,155 1030,80"
              stroke="#CEED59"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.7"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-start">
            {steps.map((step, idx) => {
              const isActive = idx === activeIdx;
              const isIvory = step.surface === "ivory";
              const Sketch = step.Sketch;

              return (
                <article
                  key={step.number}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`${step.offsetClass} ${step.shapeClass} p-8 sm:p-10 transition-all duration-500 cursor-pointer border ${
                    isIvory
                      ? "bg-[#FAF6E7] text-[#10110E] shadow-[0_24px_60px_rgba(16,17,14,0.22)]"
                      : "bg-[#192B20]/95 backdrop-blur-xs text-[#FAF6E7] shadow-[0_24px_60px_rgba(16,17,14,0.3)]"
                  } ${
                    isActive
                      ? "border-[#CEED59] -translate-y-1.5"
                      : isIvory
                      ? "border-[#10110E]/15 hover:-translate-y-1"
                      : "border-[#FAF6E7]/15 hover:-translate-y-1"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <Sketch />
                    <span
                      className={`text-xs tracking-[0.2em] font-medium tabular-nums px-3 py-1 rounded-full border ${
                        isActive
                          ? "border-[#CEED59] bg-[#CEED59] text-[#10110E]"
                          : isIvory
                          ? "border-[#10110E]/15 text-[#53563B]"
                          : "border-[#FAF6E7]/20 text-[#CEED59]"
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>

                  <div className="mt-8 space-y-3">
                    <h3 className="font-serif text-3xl font-normal leading-snug">
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isIvory ? "text-[#53563B]" : "text-[#FAF6E7]/80"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-current/10">
                    {step.opensModal ? (
                      <ReservationTrigger
                        className={`group inline-flex items-center gap-2 text-xs tracking-wider uppercase font-medium transition-colors ${
                          isIvory
                            ? "text-[#10110E] hover:text-[#53563B]"
                            : "text-[#CEED59] hover:text-[#FAF6E7]"
                        }`}
                      >
                        <span>{step.cta}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </ReservationTrigger>
                    ) : (
                      <Link
                        href={step.href}
                        onClick={(e) => e.stopPropagation()}
                        className={`group inline-flex items-center gap-2 text-xs tracking-wider uppercase font-medium transition-colors ${
                          isIvory
                            ? "text-[#10110E] hover:text-[#53563B]"
                            : "text-[#CEED59] hover:text-[#FAF6E7]"
                        }`}
                      >
                        <span>{step.cta}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
