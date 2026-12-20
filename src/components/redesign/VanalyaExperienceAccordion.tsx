"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experienceRows } from "@/config/content";

export function VanalyaExperienceAccordion() {
  const [openId, setOpenId] = useState<string>(experienceRows[0].id);

  return (
    <section
      aria-label="The Vanalya Experience"
      className="bg-pine text-ivory py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-ivory/15">
          <div className="space-y-3">
            <p className="text-xs tracking-[0.22em] uppercase text-gold">
              The Vanalya Experience
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight">
              A slower rhythm of days
            </h2>
          </div>
          <Link
            href="/experiences"
            className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-ivory/80 hover:text-ivory transition-colors"
          >
            <span>All Experiences</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-ivory/15">
          {experienceRows.map((row) => {
            const isOpen = openId === row.id;
            return (
              <div
                key={row.id}
                onMouseEnter={() => setOpenId(row.id)}
                className="transition-colors duration-300"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(row.id)}
                  className="w-full py-7 lg:py-9 flex items-center justify-between gap-6 text-left group"
                >
                  <div className="flex items-baseline gap-5 sm:gap-10">
                    <span className="text-xs tracking-widest text-gold tabular-nums">
                      {row.number}
                    </span>
                    <span
                      className={`font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight transition-colors duration-300 ${
                        isOpen ? "text-ivory" : "text-ivory/75 group-hover:text-ivory"
                      }`}
                    >
                      {row.title}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`w-2.5 h-2.5 shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-gold scale-125"
                        : "border border-ivory/40 bg-transparent group-hover:border-ivory"
                    }`}
                  />
                </button>

                {/* Smooth CSS Grid-row expansion without layout instability */}
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="pb-9 pt-1 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                      <div className="md:col-span-4 md:col-start-2">
                        <div className="relative aspect-[16/10] bg-forest overflow-hidden border border-ivory/15">
                          <Image
                            src={row.image.src}
                            alt={row.image.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <div className="md:col-span-5 space-y-4">
                        <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
                          {row.description}
                        </p>
                        <Link
                          href="/reservations"
                          className="inline-flex items-center gap-1.5 text-xs tracking-wider uppercase text-gold hover:text-ivory transition-colors"
                        >
                          <span>Plan this experience</span>
                          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
