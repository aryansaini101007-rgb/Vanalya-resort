"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { mediaAssets } from "@/config/content";

gsap.registerPlugin(ScrollTrigger);

export function DayToDuskSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const duskOverlayRef = useRef<HTMLDivElement>(null);
  const warmGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (duskOverlayRef.current) {
        gsap.fromTo(
          duskOverlayRef.current,
          { opacity: 0.2 },
          {
            opacity: 0.85,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              end: "bottom 30%",
              scrub: 1,
            },
          }
        );
      }

      if (warmGlowRef.current) {
        gsap.fromTo(
          warmGlowRef.current,
          { opacity: 0 },
          {
            opacity: 0.55,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              end: "center center",
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Evening twilight at Vanalya"
      className="relative h-[78vh] min-h-[500px] bg-pine text-ivory overflow-hidden"
    >
      {/* Daylight-to-dusk top parchment blend */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-ivory via-ivory/40 to-transparent z-20 pointer-events-none"
      />

      <Image
        src={mediaAssets.cinematic.src}
        alt={mediaAssets.cinematic.alt}
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Scroll-driven twilight atmosphere */}
      <div
        ref={duskOverlayRef}
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-pine via-pine/45 to-amber-950/25 z-10 pointer-events-none"
      />

      {/* Subtle warm lantern-like ambient horizon glow */}
      <div
        ref={warmGlowRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-16 h-48 bg-gradient-to-t from-amber-500/15 via-transparent to-transparent z-10 pointer-events-none"
      />

      <div className="relative z-20 h-full mx-auto max-w-7xl px-6 lg:px-10 flex flex-col justify-end pb-16 lg:pb-24">
        <p className="text-xs tracking-[0.22em] uppercase text-gold">
          Plate V · Daylight to Dusk
        </p>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-normal max-w-2xl leading-[1.08]">
          When the forest slows down.
        </h2>
        <p className="mt-4 text-base text-ivory/80 max-w-lg leading-relaxed">
          As amber light settles behind the Shiwalik ridge, the pavilion lamps
          warm and the woodland returns to quietness.
        </p>
      </div>
    </section>
  );
}
