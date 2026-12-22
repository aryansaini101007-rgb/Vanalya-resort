"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface HighlightItem {
  id: "tree" | "cottage" | "kingfisher" | "teacup";
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const highlightItems: HighlightItem[] = [
  {
    id: "tree",
    title: "Forest Retreat",
    description: "The calm of the forest, close at hand.",
    imageSrc: "/assets/highlights/forest-retreat.png",
    imageAlt: "Miniature 3D Indian Sal tree with moss and ferns",
  },
  {
    id: "cottage",
    title: "Thoughtful Comfort",
    description: "Beautiful spaces where you can truly rest.",
    imageSrc: "/assets/highlights/comfortable-accommodation.png",
    imageAlt: "Miniature 3D forest villa with wooden verandah and warm lantern light",
  },
  {
    id: "kingfisher",
    title: "Nature at Your Pace",
    description: "From seasonal waterfall visits to gentle walks.",
    imageSrc: "/assets/highlights/nature-experiences.png",
    imageAlt: "Miniature 3D Indian Kingfisher perched on a leafy branch",
  },
  {
    id: "teacup",
    title: "Personal Hospitality",
    description: "Personal care from our team, from arrival to departure.",
    imageSrc: "/assets/highlights/personalized-hospitality.png",
    imageAlt: "Miniature 3D ceramic tea cup on wooden saucer with tea leaves and flower",
  },
];

function LayeredHighlightVisual({ item }: { item: HighlightItem }) {
  return (
    <div className="relative w-[96px] h-[96px] sm:w-[118px] sm:h-[118px] lg:w-[136px] lg:h-[136px] shrink-0 transition-transform duration-500 ease-out group-hover:scale-105">
      <div
        className={`relative w-full h-full ${
          item.id === "kingfisher" ? "hl-wing" : ""
        }`}
      >
        <Image
          src={item.imageSrc}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 640px) 96px, (max-width: 1024px) 118px, 136px"
          className="object-contain drop-shadow-[0_10px_14px_rgba(25,43,32,0.12)]"
        />
      </div>

      {/* Forest Retreat: Drifting individual sal leaves */}
      {item.id === "tree" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="absolute inset-0 w-full h-full pointer-events-none"
          fill="none"
        >
          <path
            d="M84,48 C89,44 95,46 97,51 C91,54 86,52 84,48 Z"
            fill="#6E8B42"
            className="hl-leaf-a"
          />
          <path
            d="M74,56 C78,52 84,54 85,59 C80,61 76,59 74,56 Z"
            fill="#839E52"
            className="hl-leaf-b"
          />
        </svg>
      )}

      {/* Comfortable Accommodation: Warm glowing window & porch lantern */}
      {item.id === "cottage" && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <span className="hl-glow absolute left-[35%] top-[46%] w-5 h-5 rounded-full bg-amber-300/45 blur-[6px]" />
          <span className="hl-glow absolute left-[34%] top-[28%] w-3.5 h-3.5 rounded-full bg-amber-200/55 blur-[4px]" />
        </div>
      )}

      {/* Nature Experiences: Subtle eye blink */}
      {item.id === "kingfisher" && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <span className="hl-blink absolute left-[43%] top-[13%] w-1.5 h-1.5 rounded-full bg-[#192B20]" />
        </div>
      )}

      {/* Personalized Hospitality: Rising translucent steam + tea surface reflection */}
      {item.id === "teacup" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="absolute inset-0 w-full h-full pointer-events-none"
          fill="none"
        >
          <ellipse
            cx="54"
            cy="35"
            rx="16"
            ry="3.5"
            fill="#FFF7E6"
            className="hl-tea-shimmer"
          />
          <path
            d="M46,32 C43,24 49,18 45,10"
            stroke="#FAF6E7"
            strokeWidth="2"
            strokeLinecap="round"
            className="hl-steam-1"
          />
          <path
            d="M55,30 C59,22 52,15 56,7"
            stroke="#FFF7E6"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="hl-steam-2"
          />
          <path
            d="M64,32 C61,25 66,19 63,11"
            stroke="#FAF6E7"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="hl-steam-3"
          />
        </svg>
      )}
    </div>
  );
}

export function ResortHighlights() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`mt-16 lg:mt-24 pt-12 border-t border-[#C8A96B]/45 ${
        inView ? "hl-anim-active" : ""
      }`}
    >
      {/* Mobile: Clean 2x2 Grid | Desktop: 4 in one horizontal row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-6 lg:gap-0 lg:divide-x divide-[#C8A96B]/40">
        {highlightItems.map((item) => (
          <article
            key={item.id}
            className="group lg:px-7 lg:py-2 flex flex-col items-center text-center gap-3 lg:gap-4"
          >
            <LayeredHighlightVisual item={item} />

            <div className="min-w-0 space-y-1.5">
              <h4 className="font-serif text-lg sm:text-2xl lg:text-[1.6rem] font-semibold leading-tight text-[#192B20]">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#343B34] leading-relaxed">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
