"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { faqItems, mediaAssets } from "@/config/content";

export function FaqSplitSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  return (
    <section
      aria-label="Frequently Asked Questions"
      className="paper-surface py-24 lg:py-32 border-b border-charcoal/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Interactive Accordion */}
        <div className="lg:col-span-7 divide-y divide-charcoal/12 border-y border-charcoal/12">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                >
                  <span className="font-serif text-xl sm:text-2xl text-charcoal group-hover:text-forest transition-colors">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 border border-charcoal/15 flex items-center justify-center shrink-0 text-charcoal group-hover:bg-forest group-hover:text-ivory group-hover:border-forest transition-colors"
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                    ) : (
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                    )}
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-sm sm:text-base text-earth leading-relaxed max-w-2xl">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Editorial Heading & Framed Forest Photograph */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
          <div className="space-y-3">
            <p className="text-xs tracking-[0.22em] uppercase text-olive font-medium">
              Questions & Guidance
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-[1.06]">
              Everything you need to know
            </h2>
          </div>

          <div
            className="relative aspect-[4/4.6] max-w-sm overflow-hidden bg-parchment border border-charcoal/10"
            style={{ borderRadius: "48% 48% 2px 2px / 24% 24% 2px 2px" }}
          >
            <Image
              src={mediaAssets.intro.src}
              alt={mediaAssets.intro.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 384px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
