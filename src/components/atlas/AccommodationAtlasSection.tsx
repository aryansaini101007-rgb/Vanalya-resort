"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { accommodations, atlasIllustrations } from "@/config/content";

export function AccommodationAtlasSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = accommodations[activeIndex] ?? accommodations[0];

  return (
    <section className="relative bg-parchment/75 py-20 lg:py-32 border-y border-charcoal/10 overflow-hidden">
      {/* Subtle botanical shadow accent on right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -right-12 w-72 h-72 opacity-30 atlas-illustration rotate-12"
      >
        <Image
          src={atlasIllustrations.salBranch}
          alt=""
          fill
          sizes="288px"
          className="object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Large architectural photography (~65% desktop composition) */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] organic-mask-atlas bg-ivory overflow-hidden">
              <Image
                key={current.image.src}
                src={current.image.src}
                alt={current.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover transition-opacity duration-700"
              />
            </div>
            <p className="mt-3 text-xs text-earth font-serif italic">
              {current.image.caption}
            </p>
          </div>

          {/* Editorial selector & details */}
          <div className="lg:col-span-4 space-y-6">
            <p className="text-xs tracking-[0.22em] uppercase text-olive font-medium">
              Plate II · Sanctuary Residences
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-[1.08]">
              Stay among the trees.
            </h2>

            {/* Interactive accommodation switcher */}
            <div
              role="tablist"
              aria-label="Select villa or suite type"
              className="flex flex-wrap gap-2 pt-1"
            >
              {accommodations.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`px-4 py-2 text-xs tracking-wide transition-colors border ${
                      isSelected
                        ? "bg-forest text-ivory border-forest"
                        : "bg-ivory/70 text-charcoal border-charcoal/15 hover:border-forest"
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4 pt-2">
              <p className="text-xs tracking-[0.16em] uppercase text-walnut">
                {current.category}
              </p>
              <p className="text-base text-earth leading-relaxed">
                {current.description}
              </p>
              <ul className="space-y-2 pt-2 border-t border-charcoal/10 text-sm text-charcoal">
                {current.features.map((feat) => (
                  <li key={feat} className="flex items-baseline gap-2.5">
                    <span className="w-1.5 h-1.5 bg-olive shrink-0 -translate-y-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/accommodation"
                className="inline-flex items-center justify-center bg-forest text-ivory px-6 py-3 text-sm font-medium hover:bg-pine transition-colors"
              >
                Explore Villas
              </Link>
              <Link
                href="/reservations"
                className="text-sm font-medium text-charcoal underline underline-offset-8 decoration-1 hover:text-forest transition-colors"
              >
                Book Your Stay
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
