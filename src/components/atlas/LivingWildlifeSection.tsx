"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { atlasIllustrations } from "@/config/content";

gsap.registerPlugin(ScrollTrigger);

export function LivingWildlifeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const elephantGroupRef = useRef<HTMLDivElement>(null);
  const deerRef = useRef<HTMLDivElement>(null);
  const bgRidgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (bgRidgeRef.current) {
        gsap.to(bgRidgeRef.current, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }

      if (elephantGroupRef.current) {
        gsap.fromTo(
          elephantGroupRef.current,
          { x: "-6%" },
          {
            x: "10%",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "bottom 15%",
              scrub: 1.1,
            },
          }
        );
      }

      if (deerRef.current) {
        gsap.fromTo(
          deerRef.current,
          { x: "3%" },
          {
            x: "-3%",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "bottom 15%",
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
      aria-label="Wildlife of the Rajaji Forest Corridor"
      className="relative paper-surface py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-20">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs tracking-[0.22em] uppercase text-olive font-medium">
            Plate III · Fauna of the Foothills
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-[1.08]">
            A landscape shared with quiet neighbours.
          </h2>
          <p className="text-base text-earth leading-relaxed">
            Along the seasonal riverbeds and sal corridors bordering Rajaji
            National Park, Asian elephants, chital deer, and woodland birds move
            at the pace of the forest.
          </p>
        </div>
      </div>

      {/* Panoramic Illustrated Wildlife & Shiwalik Landscape */}
      <div className="relative mt-10 h-[340px] sm:h-[430px] lg:h-[490px] w-full overflow-hidden">
        {/* Background Shiwalik Ridge Engraving */}
        <div
          ref={bgRidgeRef}
          aria-hidden="true"
          className="absolute inset-x-0 -top-6 h-[115%] opacity-55 atlas-illustration"
        >
          <Image
            src={atlasIllustrations.shiwalikAtlas}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Distant gliding bird silhouettes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 80"
          className="absolute top-8 right-[16%] w-48 sm:w-64 opacity-60 animate-bird-glide"
          fill="none"
        >
          <path
            d="M20,40 Q32,26 44,38 Q56,26 68,40"
            stroke="#292B20"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M92,24 Q101,14 110,23 Q119,14 128,24"
            stroke="#292B20"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M150,48 Q158,39 166,47 Q174,39 182,48"
            stroke="#525544"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>

        {/* Midground Spotted Deer (Chital) */}
        <div
          ref={deerRef}
          className="absolute bottom-6 right-[6%] sm:right-[12%] w-44 sm:w-60 h-44 sm:h-60 atlas-illustration z-10"
        >
          <Image
            src={atlasIllustrations.spottedDeer}
            alt="Natural-history illustration of a Chital spotted deer in forest grass"
            fill
            sizes="240px"
            className="object-contain object-bottom"
          />
        </div>

        {/* Foreground Articulated Indian Elephant & Calf */}
        <div
          ref={elephantGroupRef}
          className="absolute bottom-4 left-[4%] sm:left-[10%] w-[310px] sm:w-[440px] lg:w-[520px] z-20 pointer-events-none"
        >
          <svg
            viewBox="0 0 520 260"
            role="img"
            aria-label="Articulated natural-history illustration of an Indian elephant walking with her calf"
            className="w-full h-auto"
          >
            {/* Subtle ground contact shadow */}
            <ellipse cx="175" cy="242" rx="115" ry="9" fill="#292B20" opacity="0.14" />
            <ellipse cx="360" cy="244" rx="62" ry="7" fill="#292B20" opacity="0.12" />

            {/* Adult Indian Elephant */}
            <g className="animate-body-sway">
              {/* Far legs */}
              <path
                d="M126,158 L118,236 L142,236 L146,162 Z"
                fill="#525544"
                stroke="#292B20"
                strokeWidth="1.5"
                className="animate-stride-b"
              />
              <path
                d="M214,154 L208,236 L232,236 L236,158 Z"
                fill="#525544"
                stroke="#292B20"
                strokeWidth="1.5"
                className="animate-stride-a"
              />
              {/* Tail */}
              <path
                d="M92,118 Q74,148 79,184"
                fill="none"
                stroke="#292B20"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Main torso & head */}
              <path
                d="M92,120 C94,76 138,56 188,62 C216,66 234,54 256,58 C278,62 292,82 288,108 C286,126 270,136 254,140 L246,158 L106,162 Z"
                fill="#785538"
                fillOpacity="0.82"
                stroke="#292B20"
                strokeWidth="1.8"
              />
              {/* Fine engraving shading lines on torso */}
              <path
                d="M120,92 Q165,84 210,94 M114,108 Q162,102 204,110 M132,126 Q172,122 214,126"
                fill="none"
                stroke="#292B20"
                strokeWidth="0.8"
                strokeOpacity="0.45"
              />
              {/* Near legs */}
              <path
                d="M106,152 L100,238 L128,238 L132,158 Z"
                fill="#785538"
                fillOpacity="0.9"
                stroke="#292B20"
                strokeWidth="1.7"
                className="animate-stride-a"
              />
              <path
                d="M226,144 L224,238 L252,238 L254,146 Z"
                fill="#785538"
                fillOpacity="0.9"
                stroke="#292B20"
                strokeWidth="1.7"
                className="animate-stride-b"
              />
              {/* Articulated Trunk */}
              <path
                d="M276,108 C294,132 294,174 280,196 C272,208 258,202 264,192 C274,176 272,144 260,124"
                fill="#785538"
                fillOpacity="0.86"
                stroke="#292B20"
                strokeWidth="1.7"
                strokeLinecap="round"
                className="animate-trunk"
              />
              {/* Tusk */}
              <path
                d="M266,132 Q284,144 294,136"
                fill="none"
                stroke="#F5EFE2"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Articulated Ear */}
              <path
                d="M236,72 C214,72 206,102 216,124 C224,134 242,126 246,102 Z"
                fill="#68734B"
                fillOpacity="0.55"
                stroke="#292B20"
                strokeWidth="1.5"
                className="animate-ear"
              />
            </g>

            {/* Elephant Calf */}
            <g transform="translate(292, 84) scale(0.58)" className="animate-body-sway">
              <path
                d="M72,126 L66,204 L88,204 L92,130 Z"
                fill="#525544"
                stroke="#292B20"
                strokeWidth="2"
                className="animate-stride-b"
              />
              <path
                d="M148,122 L144,204 L166,204 L170,126 Z"
                fill="#525544"
                stroke="#292B20"
                strokeWidth="2"
                className="animate-stride-a"
              />
              <path
                d="M52,102 C56,68 92,54 134,60 C158,64 176,56 194,68 C206,78 208,100 194,116 L184,130 L64,132 Z"
                fill="#785538"
                fillOpacity="0.82"
                stroke="#292B20"
                strokeWidth="2.2"
              />
              <path
                d="M64,124 L60,206 L84,206 L88,128 Z"
                fill="#785538"
                fillOpacity="0.9"
                stroke="#292B20"
                strokeWidth="2"
                className="animate-stride-a"
              />
              <path
                d="M158,118 L156,206 L180,206 L182,122 Z"
                fill="#785538"
                fillOpacity="0.9"
                stroke="#292B20"
                strokeWidth="2"
                className="animate-stride-b"
              />
              <path
                d="M192,98 C204,116 202,144 190,158"
                fill="none"
                stroke="#292B20"
                strokeWidth="6"
                strokeLinecap="round"
                className="animate-trunk"
              />
              <path
                d="M160,68 C144,70 140,94 148,108 C156,114 168,106 168,88 Z"
                fill="#68734B"
                fillOpacity="0.55"
                stroke="#292B20"
                strokeWidth="1.8"
                className="animate-ear"
              />
            </g>
          </svg>
        </div>

        {/* Foreground swaying forest grasses */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-12 sm:h-16 z-30 pointer-events-none"
        >
          <path
            d="M0,70 L0,48 Q45,22 70,52 Q110,16 140,56 Q190,28 230,54 Q290,18 340,58 Q420,24 470,54 Q550,20 610,58 Q700,26 760,56 Q850,18 910,56 Q990,28 1050,54 Q1130,20 1190,58 Q1280,22 1340,54 Q1395,28 1440,50 L1440,70 Z"
            fill="#68734B"
            fillOpacity="0.28"
          />
        </svg>
      </div>
    </section>
  );
}
