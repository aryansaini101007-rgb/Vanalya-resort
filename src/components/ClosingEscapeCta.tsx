"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReservationTrigger } from "./reservation/ReservationTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ClosingEscapeCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const parallaxEl = sectionRef.current?.querySelector(
        "[data-closing-parallax]"
      );
      if (parallaxEl) {
        gsap.to(parallaxEl, {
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

  return (
    <section
      ref={sectionRef}
      aria-label="Plan your stay at Vanalya Farm Stay"
      className="relative min-h-[72dvh] sm:min-h-[78dvh] flex items-center justify-center overflow-hidden bg-[#0C241A] text-[#FAF7ED] py-24 sm:py-28 lg:py-36"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          data-closing-parallax
          className="absolute -inset-y-16 inset-x-0"
        >
          <Image
            src="/assets/images/resort/vanalya-ridge-sunset-clouds.webp"
            alt="Golden sunset clouds above layered green Himalayan foothills seen from the Vanalya ridge"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,#FAF7EB_0%,rgba(12,36,26,0.55)_18%,rgba(12,36,26,0.52)_58%,rgba(38,72,48,0.82)_84%,#264830_100%)] pointer-events-none"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-10 text-center space-y-6 opacity-100">
        <h2 className="font-serif text-[clamp(2.5rem,5.8vw,5rem)] font-normal leading-[1.04] text-[#FAF7ED]">
          A Few Days, <span className="italic text-[#EADBBC]">Just for You.</span>
        </h2>

        <p className="text-[15px] sm:text-base leading-[1.8] text-[#FAF7ED]/90 max-w-[56ch] mx-auto">
          Share your dates. Let us help you plan a beautiful escape into the
          forest.
        </p>

        <div className="pt-4 flex items-center justify-center">
          <ReservationTrigger
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#FAF7ED] text-[#143C2B] pl-7 pr-2.5 py-2.5 text-sm font-semibold tracking-wide hover:bg-white transition-colors shadow-lg"
          >
            <span>Book Your Escape</span>
            <span className="w-8 h-8 rounded-full bg-[#143C2B] text-[#FAF7ED] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </ReservationTrigger>
        </div>
      </div>
    </section>
  );
}
