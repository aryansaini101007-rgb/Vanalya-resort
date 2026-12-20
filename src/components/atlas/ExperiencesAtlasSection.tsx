"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { experiences } from "@/config/content";

export function ExperiencesAtlasSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = experiences[selectedIdx] ?? experiences[0];

  return (
    <section className="relative bg-parchment/70 py-20 lg:py-32 border-y border-charcoal/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.22em] uppercase text-olive font-medium">
              Plate IV · Forest Experiences
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-[1.08]">
              Discover the rhythm of the forest.
            </h2>
          </div>
          <Link
            href="/experiences"
            className="text-sm font-medium text-forest underline underline-offset-8 decoration-1 hover:text-walnut transition-colors self-start lg:self-end"
          >
            View all experiences
          </Link>
        </div>

        {/* Main interactive composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] organic-mask-atlas bg-ivory overflow-hidden">
              <Image
                key={active.image.src}
                src={active.image.src}
                alt={active.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-opacity duration-700"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="relative w-28 h-28 atlas-illustration">
              <Image
                key={active.illustration}
                src={active.illustration}
                alt={active.illustrationAlt}
                fill
                sizes="112px"
                className="object-contain"
              />
            </div>
            <p className="text-xs tracking-[0.18em] uppercase text-walnut">
              {active.category} · {active.timing}
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
              {active.title}
            </h3>
            <p className="text-base text-earth leading-relaxed">
              {active.description}
            </p>
            <div className="pt-2">
              <Link
                href="/reservations"
                className="inline-flex items-center justify-center bg-forest text-ivory px-6 py-3 text-sm font-medium hover:bg-pine transition-colors"
              >
                Include in Your Stay
              </Link>
            </div>
          </div>
        </div>

        {/* Botanical Atlas Bottom Strip Selector */}
        <div
          role="tablist"
          aria-label="Forest experience categories"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-4"
        >
          {experiences.map((exp, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={exp.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedIdx(idx)}
                onMouseEnter={() => setSelectedIdx(idx)}
                className={`group text-left p-4 border transition-all duration-300 flex items-center gap-3.5 ${
                  isSelected
                    ? "bg-forest text-ivory border-forest"
                    : "bg-ivory/80 text-charcoal border-charcoal/12 hover:border-forest"
                }`}
              >
                <div
                  className={`relative w-11 h-11 shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105 ${
                    isSelected ? "bg-ivory/95 p-0.5" : "atlas-illustration"
                  }`}
                >
                  <Image
                    src={exp.illustration}
                    alt=""
                    fill
                    sizes="44px"
                    className="object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block font-serif text-lg leading-tight truncate">
                    {exp.title}
                  </span>
                  <span
                    className={`block text-[11px] mt-0.5 truncate ${
                      isSelected ? "text-ivory/75" : "text-earth"
                    }`}
                  >
                    {exp.category}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
