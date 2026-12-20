"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { mediaAssets } from "@/config/content";

gsap.registerPlugin(ScrollTrigger);

export function ImmersiveForestSection() {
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
          yPercent: 12,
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

  return (
    <section
      ref={sectionRef}
      aria-label="Immersive forest experience"
      className="relative min-h-[560px] lg:min-h-[680px] bg-[#10110E] text-[#FAF6E7] overflow-hidden flex items-center"
    >
      {/* Top & bottom soft transitions into #FAF6E7 warm ivory */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#FAF6E7] via-[#FAF6E7]/45 to-transparent z-20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#FAF6E7] via-[#FAF6E7]/45 to-transparent z-20 pointer-events-none"
      />

      {/* Parallax Scenic Forest & Pavilion Photography */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute -inset-y-14 inset-x-0 pointer-events-none"
      >
        <Image
          src={mediaAssets.cinematic.src}
          alt="Twilight forest pavilion and plunge water surrounded by Uttarakhand woodland"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#10110E]/35" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 lg:px-10 text-center space-y-6 py-24">
        <p className="text-xs tracking-[0.24em] uppercase text-[#CEED59]">
          Rajaji Foothills · Uttarakhand
        </p>
        <h2 className="font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] font-normal tracking-tight leading-[1.06] drop-shadow-sm">
          Far from the ordinary.
          <br />
          Closer to nature.
        </h2>
        <p className="text-sm sm:text-base text-[#FAF6E7]/90 max-w-lg mx-auto leading-relaxed">
          Misty mornings under tall sal trees, quiet stone courtyards, and
          unhurried evenings beside the forest edge.
        </p>
        <div className="pt-2">
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-3 rounded-full bg-[#10110E] text-[#FAF6E7] border border-[#FAF6E7]/20 pl-6 pr-2 py-2 text-sm font-medium hover:bg-[#53563B] transition-colors"
          >
            <span>Explore the Gallery</span>
            <span className="w-8 h-8 rounded-full bg-[#CEED59] text-[#10110E] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
