"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { mediaAssets, stepInsideSpaces } from "@/config/content";

gsap.registerPlugin(ScrollTrigger);

export function StepInsideShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 10,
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

  const current = stepInsideSpaces[activeIdx] ?? stepInsideSpaces[0];

  return (
    <section
      ref={sectionRef}
      aria-label="Step Inside Vanalya"
      className="relative min-h-[680px] lg:min-h-[760px] bg-pine text-ivory overflow-hidden flex items-center py-20 lg:py-28"
    >
      {/* Parallax Exterior / Pool Background */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute -inset-y-12 inset-x-0 pointer-events-none"
      >
        <Image
          src={mediaAssets.cinematic.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-pine/55" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Typography & Space Selector */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs tracking-[0.22em] uppercase text-gold">
            Inside the Sanctuary
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06]">
            Step inside.
            <br />
            Slow down.
            <br />
            Stay awhile.
          </h2>
          <p className="text-sm sm:text-base text-ivory/85 max-w-md leading-relaxed">
            {current.caption}
          </p>

          <div
            role="tablist"
            aria-label="Select resort space"
            className="flex flex-wrap gap-2 pt-2"
          >
            {stepInsideSpaces.map((space, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={space.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3.5 py-2 text-xs tracking-wide border transition-colors ${
                    isSelected
                      ? "bg-ivory text-forest border-ivory font-medium"
                      : "bg-pine/50 text-ivory/85 border-ivory/25 hover:border-ivory/60"
                  }`}
                >
                  {space.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <Link
              href="/accommodation"
              className="inline-flex items-center gap-2 text-sm text-ivory underline underline-offset-8 decoration-1 hover:text-gold transition-colors"
            >
              <span>View residences</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Center/Right Floating Photographic Portal */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-ivory p-3 sm:p-4 shadow-2xl border border-ivory/20 text-charcoal">
            <div className="relative aspect-[4/4.2] overflow-hidden bg-parchment">
              <Image
                key={current.image.src}
                src={current.image.src}
                alt={current.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover transition-opacity duration-500"
              />
            </div>
            <div className="pt-3.5 pb-1 px-1 flex items-center justify-between text-xs">
              <span className="font-serif text-lg text-charcoal">
                {current.label}
              </span>
              <span className="text-earth tabular-nums">
                {activeIdx + 1} / {stepInsideSpaces.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
