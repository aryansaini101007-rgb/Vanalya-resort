"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { atlasIllustrations, mediaAssets } from "@/config/content";

gsap.registerPlugin(ScrollTrigger);

export function ForestIntroductionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const hornbillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (trailRef.current) {
        const len = trailRef.current.getTotalLength();
        gsap.set(trailRef.current, {
          strokeDasharray: "6 8",
          strokeDashoffset: len,
        });
        gsap.to(trailRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 55%",
            scrub: 0.9,
          },
        });
      }

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { scale: 0.96, y: 24 },
          {
            scale: 1,
            y: 0,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: photoRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      if (hornbillRef.current) {
        gsap.to(hornbillRef.current, {
          y: -12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="forest-introduction"
      ref={sectionRef}
      className="relative paper-surface py-20 lg:py-32 overflow-hidden"
    >
      {/* Top-left oversized Sal botanical branch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -left-10 w-56 sm:w-80 lg:w-96 aspect-square opacity-75 animate-leaf-sway atlas-illustration z-10"
      >
        <Image
          src={atlasIllustrations.salBranch}
          alt=""
          fill
          sizes="(max-width: 768px) 224px, 384px"
          className="object-contain"
        />
      </div>

      {/* Animated dotted forest trail SVG connecting text and photograph */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        fill="none"
        className="pointer-events-none absolute inset-x-0 top-24 w-full h-auto opacity-50 hidden lg:block"
      >
        <path
          ref={trailRef}
          d="M110,330 C230,290 300,190 460,210 C600,228 650,120 820,130"
          stroke="#785538"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-5 lg:pt-16 space-y-6">
            <p className="text-xs tracking-[0.22em] uppercase text-olive font-medium">
              Plate I · The Sal Sanctuary
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-tight text-charcoal leading-[1.06]">
              A forest journey into Rajaji.
            </h2>
            <p className="text-base text-earth leading-relaxed">
              Bordering the Shiwalik foothills of Uttarakhand, Vanalya is shaped
              as a quiet clearing inside mature sal and teak woodland. Stone
              pathways, breathable lime walls, and deep timber verandas let
              morning mist and birdcall set the rhythm of the day.
            </p>

            {/* Perched Hornbill engraving */}
            <div className="pt-4 flex items-end gap-6">
              <div
                ref={hornbillRef}
                className="relative w-36 h-36 sm:w-44 sm:h-44 shrink-0 atlas-illustration"
              >
                <Image
                  src={atlasIllustrations.hornbill}
                  alt="Natural-history illustration of a Great Indian Hornbill perched on a sal branch"
                  fill
                  sizes="176px"
                  className="object-contain"
                />
              </div>
              <div className="pb-4 space-y-2">
                <p className="text-xs italic font-serif text-walnut text-base">
                  Buceros bicornis — Canopy edge observer
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center text-sm font-medium text-forest underline underline-offset-8 decoration-1 hover:text-walnut transition-colors"
                >
                  Read the Vanalya story
                </Link>
              </div>
            </div>
          </div>

          {/* Right organic-masked realistic forest photograph */}
          <div className="lg:col-span-7 relative">
            <div
              ref={photoRef}
              className="relative aspect-[4/5] sm:aspect-[5/6] max-w-xl ml-auto organic-mask-atlas shadow-sm bg-parchment overflow-hidden"
            >
              <Image
                src={mediaAssets.intro.src}
                alt={mediaAssets.intro.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-right text-xs text-earth italic font-serif">
              {mediaAssets.intro.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
