"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/config/content";

interface GalleryGridProps {
  items: GalleryItem[];
  showFilters?: boolean;
}

const CATEGORIES = ["All", "Architecture", "Forest", "Interiors", "Evenings"] as const;

export function GalleryGrid({ items, showFilters = false }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    dialogRef.current?.showModal();
  };

  const closeLightbox = useCallback(() => {
    dialogRef.current?.close();
    setSelectedIndex(null);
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

  // Keyboard navigation inside open lightbox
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
      }
    };

    const handleClose = () => setSelectedIndex(null);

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

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter gallery photographs by theme"
          className="flex flex-wrap items-center gap-6 pb-8 mb-10 border-b border-charcoal/10"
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
                  setSelectedIndex(null);
                }}
                className={`text-sm pb-1 transition-colors border-b ${
                  isSelected
                    ? "text-charcoal border-forest font-medium"
                    : "text-earth border-transparent hover:text-charcoal"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Editorial asymmetric grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
        {filteredItems.map((item, idx) => {
          const spanClass =
            item.aspect === "wide"
              ? "md:col-span-8 aspect-[16/10]"
              : item.aspect === "portrait"
              ? "md:col-span-4 aspect-[4/5]"
              : "md:col-span-6 aspect-[16/10]";

          return (
            <figure key={item.id} className={`${spanClass} group relative`}>
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                aria-label={`View ${item.title} in full screen`}
                className="image-frame relative w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-forest-deep/75 via-forest-deep/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex items-end justify-between">
                  <span className="text-ivory font-serif text-xl">{item.title}</span>
                  <span className="text-xs text-ivory/80 tracking-wide">
                    {item.category}
                  </span>
                </span>
              </button>
            </figure>
          );
        })}
      </div>

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          if (Math.abs(delta) > 48) {
            if (delta > 0) showPrev();
            else showNext();
          }
          touchStartX.current = null;
        }}
        className="m-auto w-[92vw] max-w-5xl bg-forest-deep text-ivory p-0 border border-ivory/15"
      >
        {currentItem && (
          <div className="relative flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-ivory/10">
              <div>
                <h1 id="lightbox-title" className="font-serif text-xl text-ivory">
                  {currentItem.title}
                </h1>
                <p className="text-xs text-ivory/65 mt-0.5">
                  {currentItem.image.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="inline-flex items-center justify-center w-10 h-10 text-ivory/80 hover:text-ivory"
              >
                <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="relative w-full aspect-[16/10] bg-black/40">
              <Image
                src={currentItem.image.src}
                alt={currentItem.image.alt}
                fill
                sizes="92vw"
                className="object-contain"
                priority
              />
            </div>

            <div className="flex items-center justify-between px-6 py-4 border-t border-ivory/10 text-xs text-ivory/75">
              <span>
                {(selectedIndex ?? 0) + 1} / {filteredItems.length}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-ivory/20 hover:bg-ivory/10 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-ivory/20 hover:bg-ivory/10 transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
