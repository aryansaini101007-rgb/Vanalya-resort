"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { stayCards } from "@/config/content";

export function VanalyaStayCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const total = stayCards.length;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsSmallScreen(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Automatic shuffle every 2 seconds (pauses on hover, focus, drag, or reduced motion)
  useEffect(() => {
    if (isPaused) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    setIsPaused(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current !== null) {
      const delta = e.clientX - dragStartX.current;
      if (Math.abs(delta) > 40) {
        if (delta > 0) goPrev();
        else goNext();
      }
    }
    dragStartX.current = null;
    setIsPaused(false);
  };

  const activeCard = stayCards[activeIndex] ?? stayCards[0];

  return (
    <section
      id="vanalya-stay"
      aria-label="The Vanalya Stay"
      className="paper-surface py-24 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-olive font-medium">
              The Vanalya Stay
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal tracking-tight text-charcoal leading-[1.06]">
              Stay Close to the Forest
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 lg:gap-6">
            <p className="text-sm text-earth max-w-sm leading-relaxed">
              Villas and suites for restful nights, slow mornings and space to call your own.
            </p>
            <Link
              href="/accommodation"
              className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-5 py-2.5 text-xs tracking-wide uppercase text-charcoal hover:bg-forest hover:text-ivory hover:border-forest transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>Explore Our Stays</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Curved Arc Perspective Fan with Subtle Animated Gradient Borders */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Vanalya accommodation showcase"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative h-[410px] sm:h-[470px] lg:h-[520px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing touch-pan-y"
          style={{ perspective: "1500px" }}
        >
          {stayCards.map((card, idx) => {
            let offset = idx - activeIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const spread = isSmallScreen ? 115 : 195;
            const translateX =
              abs === 0
                ? 0
                : Math.sign(offset) * (abs === 1 ? spread : spread * 1.82);
            const translateY = abs === 0 ? 0 : abs === 1 ? 26 : 74;
            const rotateZ = offset * 7;
            const scale = isCenter ? 1 : abs === 1 ? 0.89 : 0.78;
            const zIndex = 30 - abs * 10;
            const opacity = abs > 2 ? 0 : isCenter ? 1 : abs === 1 ? 0.96 : 0.88;

            return (
              <div
                key={card.id}
                style={{
                  transform: `translate3d(${translateX}px, ${translateY}px, 0) rotateZ(${rotateZ}deg) scale(${scale})`,
                  zIndex,
                  opacity,
                  transition:
                    "transform 680ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease",
                }}
                className={`group absolute w-[250px] sm:w-[310px] lg:w-[350px] rounded-[24px] stay-card-gradient-border ${isCenter
                  ? "p-[3px] shadow-[0_28px_60px_rgba(16,29,21,0.24)]"
                  : "p-[2.5px] shadow-[0_18px_42px_rgba(16,29,21,0.14)] hover:-translate-y-1.5"
                  }`}
              >
                <div className="rounded-[21px] stay-card-surface-gradient p-3 sm:p-3.5 transition-transform duration-300">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select ${card.title}`}
                    className="w-full text-left block focus-visible:outline-2 rounded-xl"
                  >
                    <div className="rounded-[16px] p-[2px] stay-card-gradient-border">
                      <div className="relative aspect-square rounded-[14px] overflow-hidden bg-parchment">
                        <Image
                          src={card.image.src}
                          alt={card.image.alt}
                          fill
                          sizes="(max-width: 640px) 250px, (max-width: 1024px) 310px, 350px"
                          style={card.objectPosition ? { objectPosition: card.objectPosition } : undefined}
                          className="object-cover pointer-events-none"
                        />
                      </div>
                    </div>
                    <div className="pt-3.5 pb-1 px-1 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#10110E] leading-snug">
                          {card.title}
                        </h3>
                        <p className="text-[11px] font-medium text-[#242820]/80 leading-snug mt-1">
                          {card.subtitle}
                        </p>
                      </div>
                      {isCenter && (
                        <Link
                          href={card.href}
                          onClick={(e) => e.stopPropagation()}
                          aria-label={card.ctaLabel ?? `Explore ${card.title}`}
                          className="shrink-0 w-7 h-7 rounded-full border border-charcoal/20 flex items-center justify-center text-charcoal hover:bg-forest hover:text-ivory hover:border-forest transition-colors"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls & Active Counter */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous sanctuary card"
              className="w-9 h-9 rounded-full border border-charcoal/20 flex items-center justify-center text-charcoal hover:bg-forest hover:text-ivory hover:border-forest transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <span className="rounded-full bg-forest text-ivory px-4 py-1.5 text-xs tracking-widest tabular-nums">
              {activeIndex + 1} / {total}
            </span>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next sanctuary card"
              className="w-9 h-9 rounded-full border border-charcoal/20 flex items-center justify-center text-charcoal hover:bg-forest hover:text-ivory hover:border-forest transition-colors"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <p className="text-xs text-earth">
            <Link
              href={activeCard.href}
              className="text-forest underline underline-offset-4 hover:text-walnut"
            >
              {activeCard.ctaLabel ?? `Explore ${activeCard.title}`}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
