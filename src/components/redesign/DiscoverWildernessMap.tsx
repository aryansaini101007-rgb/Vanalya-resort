"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import { atlasIllustrations, wildernessMarkers } from "@/config/content";

export function DiscoverWildernessMap() {
  const [activeId, setActiveId] = useState(wildernessMarkers[0].id);
  const active =
    wildernessMarkers.find((m) => m.id === activeId) ?? wildernessMarkers[0];

  return (
    <section
      aria-label="Discover the Wilderness"
      className="relative bg-parchment/75 py-24 lg:py-32 border-y border-charcoal/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs tracking-[0.22em] uppercase text-olive font-medium">
              Forest Atlas · Rajaji National Park
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-[1.08]">
              Discover the wilderness.
            </h2>
          </div>

          <Link
            href="/location"
            className="inline-flex items-center gap-2 border border-charcoal/20 px-5 py-2.5 text-xs tracking-wide uppercase text-charcoal hover:bg-forest hover:text-ivory hover:border-forest transition-colors self-start lg:self-end"
          >
            <Compass className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>Arrival & Location</span>
          </Link>
        </div>

        {/* Cartographic Atlas Container */}
        <div className="relative bg-ivory border border-charcoal/12 min-h-[460px] lg:min-h-[540px] overflow-hidden">
          {/* Engraved Shiwalik Topographic Backdrop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-45 atlas-illustration pointer-events-none"
          >
            <Image
              src={atlasIllustrations.shiwalikAtlas}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          {/* Subtle SVG contour lines & conceptual trail */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 540"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
            fill="none"
          >
            <path
              d="M60,380 C210,330 340,210 480,248 C620,285 710,165 880,185"
              stroke="#785538"
              strokeWidth="1.5"
              strokeDasharray="6 7"
            />
            <path
              d="M250,184 C320,230 400,250 480,248 C580,246 660,320 740,345"
              stroke="#7C8565"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
          </svg>

          {/* Interactive Destination Markers (Desktop / Tablet spatial placement) */}
          <div className="hidden md:block absolute inset-0">
            {wildernessMarkers.map((marker) => {
              const isSelected = marker.id === active.id;
              return (
                <button
                  key={marker.id}
                  type="button"
                  onClick={() => setActiveId(marker.id)}
                  onMouseEnter={() => setActiveId(marker.id)}
                  style={{
                    left: `${marker.xPercent}%`,
                    top: `${marker.yPercent}%`,
                  }}
                  aria-pressed={isSelected}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5 pr-3.5 pl-1.5 py-1.5 border transition-all duration-300 shadow-sm ${
                    isSelected
                      ? "bg-forest text-ivory border-forest scale-105 z-20"
                      : "bg-ivory/95 text-charcoal border-charcoal/15 hover:border-forest z-10"
                  }`}
                >
                  <span className="relative w-8 h-8 overflow-hidden shrink-0 bg-parchment">
                    <Image
                      src={marker.image.src}
                      alt=""
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </span>
                  <span className="text-left leading-tight">
                    <span className="block text-xs font-medium whitespace-nowrap">
                      {marker.title}
                    </span>
                    <span
                      className={`block text-[10px] whitespace-nowrap ${
                        isSelected ? "text-ivory/75" : "text-earth"
                      }`}
                    >
                      {marker.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile Marker Selector Strip */}
          <div className="md:hidden relative z-20 p-4 flex gap-2 overflow-x-auto border-b border-charcoal/10 bg-ivory/90">
            {wildernessMarkers.map((marker) => {
              const isSelected = marker.id === active.id;
              return (
                <button
                  key={marker.id}
                  type="button"
                  onClick={() => setActiveId(marker.id)}
                  className={`px-3.5 py-2 text-xs whitespace-nowrap border transition-colors ${
                    isSelected
                      ? "bg-forest text-ivory border-forest"
                      : "bg-ivory text-charcoal border-charcoal/15"
                  }`}
                >
                  {marker.title}
                </button>
              );
            })}
          </div>

          {/* Floating Expanded Preview Card (bottom-left on desktop, stacked on mobile) */}
          <div className="relative md:absolute md:bottom-6 md:left-6 z-20 m-4 md:m-0 w-auto md:w-[360px] bg-forest text-ivory border border-ivory/15 shadow-xl overflow-hidden">
            <div className="relative h-40 w-full bg-pine">
              <Image
                key={active.image.src}
                src={active.image.src}
                alt={active.image.alt}
                fill
                sizes="360px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-transparent"
              />
            </div>
            <div className="p-6 space-y-3">
              <p className="text-[11px] tracking-[0.18em] uppercase text-gold">
                {active.subtitle}
              </p>
              <h3 className="font-serif text-2xl font-normal">{active.title}</h3>
              <p className="text-xs text-ivory/80 leading-relaxed">
                {active.description}
              </p>
              <div className="pt-1">
                <Link
                  href={active.href}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ivory hover:text-gold transition-colors"
                >
                  <span>Explore details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <p className="hidden md:block absolute bottom-4 right-5 text-[11px] text-earth italic font-serif bg-ivory/85 px-2.5 py-1">
            Conceptual regional atlas · Select any marker to explore
          </p>
        </div>
      </div>
    </section>
  );
}
