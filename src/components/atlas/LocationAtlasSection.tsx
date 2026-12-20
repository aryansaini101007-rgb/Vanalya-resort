"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { atlasIllustrations, locationDetails } from "@/config/content";

gsap.registerPlugin(ScrollTrigger);

export function LocationAtlasSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (routeRef.current) {
        const len = routeRef.current.getTotalLength();
        gsap.set(routeRef.current, {
          strokeDasharray: "6 7",
          strokeDashoffset: len,
        });
        gsap.to(routeRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "center center",
            scrub: 0.9,
          },
        });
      }

      if (markerRef.current) {
        gsap.fromTo(
          markerRef.current,
          { scale: 0.6, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "back.out(1.6)",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "center 70%",
              once: true,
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
      className="relative bg-parchment/70 py-20 lg:py-32 border-y border-charcoal/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Conceptual Illustrated Forest Atlas */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] bg-ivory border border-charcoal/15 p-4 sm:p-6 overflow-hidden">
              <div className="relative w-full h-full atlas-illustration opacity-85">
                <Image
                  src={atlasIllustrations.shiwalikAtlas}
                  alt="Conceptual botanical atlas illustration of the Shiwalik foothills and Rajaji forest valley"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>

              {/* Animated dotted travel route & Vanalya destination marker */}
              <svg
                viewBox="0 0 600 400"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <path
                  ref={routeRef}
                  d="M70,320 C140,280 185,290 250,240 C315,190 355,215 435,145"
                  fill="none"
                  stroke="#18351F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <g ref={markerRef} transform="translate(435, 145)">
                  <circle r="14" fill="#18351F" fillOpacity="0.16" />
                  <circle r="6" fill="#18351F" stroke="#F5EFE2" strokeWidth="2" />
                  <text
                    x="14"
                    y="4"
                    fill="#18351F"
                    fontSize="13"
                    fontFamily="Georgia, serif"
                    fontStyle="italic"
                  >
                    Vanalya
                  </text>
                </g>
              </svg>

              <p className="absolute bottom-3 left-5 text-[11px] text-earth italic font-serif bg-ivory/85 px-2 py-0.5">
                Conceptual atlas — exact coordinates shared upon confirmation
              </p>
            </div>
          </div>

          {/* Right: Arrival Information */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs tracking-[0.22em] uppercase text-olive font-medium">
              Plate VII · Forest Atlas & Arrival
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-[1.08]">
              The journey begins here.
            </h2>
            <p className="text-base text-earth leading-relaxed">
              {locationDetails.settingDescription}
            </p>

            <div className="bg-ivory/80 border border-charcoal/10 divide-y divide-charcoal/10">
              {locationDetails.accessNotes.map((note) => (
                <div
                  key={note.label}
                  className="p-5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6"
                >
                  <span className="text-xs tracking-[0.16em] uppercase text-walnut w-24 shrink-0">
                    {note.label}
                  </span>
                  <p className="text-sm text-charcoal">{note.detail}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href={locationDetails.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3.5 text-sm font-medium hover:bg-pine transition-colors"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <Link
                href="/location"
                className="text-sm font-medium text-charcoal underline underline-offset-8 decoration-1 hover:text-forest transition-colors"
              >
                Arrival guide
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
