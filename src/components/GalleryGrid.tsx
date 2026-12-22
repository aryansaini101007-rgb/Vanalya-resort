"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Loader2, X } from "lucide-react";
import type {
  GalleryFilterCategory,
  GalleryPageItem,
} from "@/config/galleryData";

interface GalleryGridProps {
  items: GalleryPageItem[];
  showFilters?: boolean;
}

const CATEGORIES: ReadonlyArray<"All" | GalleryFilterCategory> = [
  "All",
  "Villas & Suites",
  "Pool & Waterfall",
  "Forest & Grounds",
  "Dining",
  "Experiences",
];

const PAGE_SIZE = 12;

export function GalleryGrid({ items, showFilters = false }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<
    "All" | GalleryFilterCategory
  >("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [loadedSrcs, setLoadedSrcs] = useState<Record<string, true>>({});

  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lightboxImgRef = useRef<HTMLImageElement | null>(null);

  const filteredItems = useMemo(
    () =>
      activeCategory === "All"
        ? items
        : items.filter((item) => item.category === activeCategory),
    [activeCategory, items]
  );

  const displayedItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  const openLightbox = (index: number, triggerEl: HTMLButtonElement | null) => {
    lastTriggerRef.current = triggerEl;
    setSelectedIndex(index);
    dialogRef.current?.showModal();
  };

  const closeLightbox = useCallback(() => {
    dialogRef.current?.close();
    setSelectedIndex(null);
    // Restore focus to the thumbnail button that opened the viewer
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  // Keyboard navigation & Escape/outside-click handling inside open lightbox
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!dialog.open) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      }
    };

    const handleClose = () => {
      setSelectedIndex(null);
      window.setTimeout(() => {
        lastTriggerRef.current?.focus();
      }, 0);
    };

    // Safari fallback for closedby="any"
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (dialog.open) pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (dialog.open && pressedOutside && isOutside(e)) {
        closeLightbox();
      }
      pressedOutside = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [closeLightbox, showNext, showPrev]);

  const currentItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  const markLoaded = useCallback((src: string) => {
    setLoadedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  }, []);

  // Ensure already-cached images clear the loading spinner immediately
  useEffect(() => {
    if (!currentItem) return;
    const img = lightboxImgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      markLoaded(currentItem.image.src);
    }
  }, [currentItem, markLoaded]);

  const isCurrentLoaded = currentItem ? Boolean(loadedSrcs[currentItem.image.src]) : false;

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter gallery photographs by theme"
          className="flex items-center gap-5 sm:gap-7 overflow-x-auto pb-4 mb-8 border-b border-charcoal/12 whitespace-nowrap -mx-6 px-6 sm:mx-0 sm:px-0"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category);
                  setVisibleCount(PAGE_SIZE);
                  setSelectedIndex(null);
                }}
                className={`text-sm pb-2 shrink-0 transition-colors border-b-2 ${
                  isSelected
                    ? "text-charcoal border-forest font-semibold"
                    : "text-earth border-transparent hover:text-charcoal"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Mobile: waterfall full-width, then 2 columns. Desktop: balanced 3-column grid. */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7">
        {displayedItems.map((item, idx) => {
          const isWaterfallFirst =
            activeCategory === "All" &&
            idx === 0 &&
            item.id === "gal-waterfall";
          const spanClass = isWaterfallFirst
            ? "col-span-2 lg:col-span-1"
            : "col-span-1";

          return (
            <figure key={item.id} className={`${spanClass} flex flex-col`}>
              <button
                type="button"
                onClick={(e) => openLightbox(idx, e.currentTarget)}
                aria-label={`View ${item.title}`}
                className="group relative w-full aspect-[4/3] overflow-hidden rounded-sm bg-parchment focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  loading={idx < 3 ? "eager" : "lazy"}
                  priority={idx < 3}
                  sizes={
                    isWaterfallFirst
                      ? "(max-width: 1024px) 100vw, 33vw"
                      : "(max-width: 1024px) 50vw, 33vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
              <figcaption className="mt-2.5 text-sm font-serif text-charcoal leading-snug">
                {item.title}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* View More Photos button — adds 12 per tap and hides when none remain */}
      {hasMore && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="inline-flex items-center justify-center rounded-full border border-forest text-forest px-8 py-3 text-sm font-medium hover:bg-forest hover:text-ivory transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            View More Photos
          </button>
        </div>
      )}

      {/* Native <dialog> Full-Screen Lightbox */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta =
            (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          if (Math.abs(delta) > 48) {
            if (delta > 0) showPrev();
            else showNext();
          }
          touchStartX.current = null;
        }}
        className="m-auto w-[94vw] max-w-5xl bg-forest-deep text-ivory p-0 border border-ivory/15 rounded-sm"
      >
        {currentItem && (
          <div className="relative flex flex-col">
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-ivory/10">
              <h2
                id="lightbox-title"
                className="font-serif text-lg sm:text-xl text-ivory font-normal"
              >
                {currentItem.title}
              </h2>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photograph"
                className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-ivory/85 hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-ivory"
              >
                <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="relative w-full aspect-[16/10] bg-black/50 flex items-center justify-center">
              {!isCurrentLoaded && (
                <div
                  aria-label="Loading photograph"
                  className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
                >
                  <Loader2
                    className="w-7 h-7 text-ivory/75 animate-spin"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
              )}
              <Image
                ref={lightboxImgRef}
                key={currentItem.id}
                src={currentItem.image.src}
                alt={currentItem.image.alt}
                fill
                sizes="94vw"
                onLoad={() => markLoaded(currentItem.image.src)}
                className={`object-contain transition-opacity duration-200 ${
                  isCurrentLoaded ? "opacity-100" : "opacity-0"
                }`}
                priority
              />
            </div>

            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-t border-ivory/10 text-xs text-ivory/85">
              <span aria-live="polite" className="tabular-nums">
                {(selectedIndex ?? 0) + 1} / {filteredItems.length}
              </span>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-ivory/25 hover:bg-ivory/10 transition-colors rounded-sm"
                >
                  <ChevronLeft
                    className="w-4 h-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-ivory/25 hover:bg-ivory/10 transition-colors rounded-sm"
                >
                  <span>Next</span>
                  <ChevronRight
                    className="w-4 h-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
