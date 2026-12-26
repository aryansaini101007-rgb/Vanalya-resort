"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

const interiorPhotos = [
  {
    id: "villa-bedroom",
    label: "Bedroom Interior",
    caption: "Restful nights and unhurried mornings.",
    src: "/assets/images/resort/vanalya-villa-bedroom-interior.webp",
    alt: "Warm villa bedroom interior with king-size bed, timber ceiling, cane seating, and forest-facing window at Vanalya Farm Stay",
  },
  {
    id: "villa-bathroom",
    label: "Bathroom Interior",
    caption: "A thoughtful space to refresh and unwind.",
    src: "/assets/images/resort/vanalya-suite-bathroom-interior.webp",
    alt: "Tiled villa bathroom interior with wooden vanity, vessel sink, mirror, and rain shower at Vanalya Farm Stay",
  },
] as const;

export function VillaInteriorsPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const total = interiorPhotos.length;
  const activePhoto = interiorPhotos[activeIndex];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    const returnFocusEl = triggerRef.current;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      returnFocusEl?.focus();
    };
  }, [lightboxOpen, goNext, goPrev]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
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
  };

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 border-t border-charcoal/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs tracking-[0.18em] uppercase text-walnut">
            Shared Preview
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
            Villa Interiors
          </h2>
          <p className="text-sm sm:text-base text-earth leading-relaxed">
            A glimpse inside our 1BHK villa interiors. Representative bedroom
            and bathroom photographs from Vanalya Farm Stay.
          </p>

          <div
            className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2"
            role="tablist"
            aria-label="Choose villa interior photograph"
          >
            {interiorPhotos.map((photo, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex items-center gap-3 rounded-lg p-1.5 pr-3 border transition-all duration-300 text-left focus-visible:outline-2 focus-visible:outline-forest ${
                    isActive
                      ? "border-forest bg-[#FAF7EB]"
                      : "border-charcoal/15 bg-transparent hover:border-forest/50"
                  }`}
                >
                  <span className="relative w-14 h-10 rounded overflow-hidden shrink-0 bg-parchment">
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </span>
                  <span className="text-xs font-medium text-charcoal whitespace-nowrap">
                    {photo.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative aspect-[16/10] organic-mask-atlas bg-parchment overflow-hidden select-none touch-pan-y"
          >
            {interiorPhotos.map((photo, idx) => (
              <Image
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                  idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              />
            ))}

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open ${activePhoto.label} fullscreen`}
              className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-charcoal/65 text-ivory hover:bg-forest transition-colors focus-visible:outline-2 focus-visible:outline-ivory"
            >
              <Expand className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous interior photo"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-charcoal/65 text-ivory hover:bg-forest transition-colors focus-visible:outline-2 focus-visible:outline-ivory"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next interior photo"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-charcoal/65 text-ivory hover:bg-forest transition-colors focus-visible:outline-2 focus-visible:outline-ivory"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-earth font-serif italic">
              {activePhoto.label} — {activePhoto.caption}
            </p>
            <span className="text-[11px] tracking-widest text-earth tabular-nums shrink-0">
              {activeIndex + 1} / {total}
            </span>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePhoto.label} lightbox`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/92 p-4 sm:p-8"
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-ivory/15 text-ivory hover:bg-ivory/25 transition-colors focus-visible:outline-2 focus-visible:outline-ivory"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-ivory/15 text-ivory hover:bg-ivory/25 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative w-full max-w-5xl max-h-[82dvh] flex flex-col items-center gap-3"
          >
            <div className="relative w-full aspect-[3/2] max-h-[74dvh]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <p className="text-sm text-ivory/90 font-serif text-center">
              {activePhoto.label} — {activePhoto.caption}{" "}
              <span className="text-ivory/60 font-sans text-xs ml-2 tabular-nums">
                ({activeIndex + 1} / {total})
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-ivory/15 text-ivory hover:bg-ivory/25 transition-colors"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
