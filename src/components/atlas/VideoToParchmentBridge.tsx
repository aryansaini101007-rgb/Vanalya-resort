"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function VideoToParchmentBridge() {
  const bridgeRef = useRef<HTMLDivElement>(null);
  const contourRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      contourRefs.current.forEach((path, idx) => {
        if (!path) return;
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: bridgeRef.current,
            start: "top 90%",
            end: "bottom 40%",
            scrub: 0.8,
          },
          delay: idx * 0.05,
        });
      });
    }, bridgeRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={bridgeRef}
      aria-hidden="true"
      className="relative -mt-16 sm:-mt-24 z-20 pointer-events-none select-none overflow-hidden"
    >
      {/* Organic torn-parchment & topographic edge rising over the hero video */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="w-full h-24 sm:h-36 block"
      >
        <path
          d="M0,104 C90,82 175,118 280,92 C410,60 520,108 660,78 C790,50 920,98 1060,68 C1190,40 1320,84 1440,54 L1440,160 L0,160 Z"
          fill="#EEE4D0"
          opacity="0.72"
        />
        <path
          d="M0,122 C110,96 220,132 340,106 C470,78 590,124 740,94 C880,66 1010,114 1160,84 C1280,60 1370,98 1440,76 L1440,160 L0,160 Z"
          fill="#F5EFE2"
        />
        {/* Animated fine topographic contour lines */}
        <path
          ref={(el) => {
            contourRefs.current[0] = el;
          }}
          d="M0,116 C140,88 260,128 400,96 C540,64 680,116 830,84 C980,52 1140,104 1290,74 C1360,60 1405,72 1440,68"
          fill="none"
          stroke="#68734B"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <path
          ref={(el) => {
            contourRefs.current[1] = el;
          }}
          d="M0,134 C160,110 310,142 470,114 C630,86 770,132 940,104 C1110,76 1270,118 1440,92"
          fill="none"
          stroke="#785538"
          strokeWidth="0.9"
          strokeOpacity="0.35"
        />
      </svg>
    </div>
  );
}
