"use client";

import Image from "next/image";
import { momentsRowOne, momentsRowTwo, type MomentCard } from "@/config/content";

function MomentTile({ card }: { card: MomentCard }) {
  return (
    <article className="w-[300px] sm:w-[360px] shrink-0 bg-parchment/60 border border-charcoal/10 p-4 flex items-center gap-4">
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 overflow-hidden bg-ivory">
        <Image
          src={card.image.src}
          alt={card.image.alt}
          fill
          sizes="112px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0 space-y-1.5">
        <p className="text-[10px] tracking-[0.18em] uppercase text-walnut">
          {card.tag}
        </p>
        <h3 className="font-serif text-xl text-charcoal leading-tight">
          {card.title}
        </h3>
        <p className="text-xs text-earth leading-relaxed line-clamp-3">
          {card.note}
        </p>
      </div>
    </article>
  );
}

export function MomentsMarqueeSection() {
  return (
    <section
      aria-label="Moments worth remembering"
      className="bg-ivory py-24 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-3">
          <p className="text-xs tracking-[0.22em] uppercase text-olive font-medium">
            Atmosphere & Stillness
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal">
            Moments worth remembering.
          </h2>
        </div>
        <p className="text-xs text-earth max-w-xs leading-relaxed">
          Curated glimpses of Vanalya. Verified guest reflections will appear
          here following the opening season.
        </p>
      </div>

      {/* Dual opposite-direction marquee rows (pause on hover or focus) */}
      <div className="space-y-5 marquee-group">
        <div className="overflow-x-auto sm:overflow-hidden">
          <div className="flex gap-5 w-max animate-marquee-left px-6">
            {[...momentsRowOne, ...momentsRowOne].map((card, idx) => (
              <MomentTile key={`${card.id}-${idx}`} card={card} />
            ))}
          </div>
        </div>

        <div className="overflow-x-auto sm:overflow-hidden">
          <div className="flex gap-5 w-max animate-marquee-right px-6">
            {[...momentsRowTwo, ...momentsRowTwo].map((card, idx) => (
              <MomentTile key={`${card.id}-${idx}`} card={card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
