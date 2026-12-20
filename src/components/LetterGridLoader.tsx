"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

const BRAND_WORD = "Vanalya";

export function LetterGridLoader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const [typedText, setTypedText] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      overlay.style.display = "none";
      return;
    }

    const finish = () => {
      setDone(true);
    };

    // Failsafe so the loader can never permanently block the page
    const safetyTimer = window.setTimeout(finish, 2600);

    // Letter-by-letter typing animation for "Vanalya"
    let charIndex = 0;
    const typeInterval = window.setInterval(() => {
      charIndex += 1;
      setTypedText(BRAND_WORD.slice(0, charIndex));
      if (charIndex >= BRAND_WORD.length) {
        window.clearInterval(typeInterval);
      }
    }, 85);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimer);
          window.clearInterval(typeInterval);
          finish();
        },
      });

      if (emblemRef.current) {
        tl.fromTo(
          emblemRef.current,
          { clipPath: "inset(100% 0% 0% 0%)", scale: 0.94, opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            opacity: 1,
            duration: 0.65,
            ease: "power2.out",
          },
          0.15
        );
      }

      if (subtitleRef.current) {
        tl.fromTo(
          subtitleRef.current,
          { opacity: 0, y: 8 },
          { opacity: 0.85, y: 0, duration: 0.4, ease: "power2.out" },
          0.75
        );
      }

      // Smooth upward curtain reveal into the hero
      tl.to(
        overlay,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.55,
          ease: "power3.inOut",
        },
        1.45
      );
    });

    return () => {
      window.clearTimeout(safetyTimer);
      window.clearInterval(typeInterval);
      ctx.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 bg-[#10291F] text-[#F5EEDB] flex items-center justify-center overflow-hidden"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(245,238,219,0.18) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center select-none px-6">
        {/* Complete Official Vanalya Logo (Uncut) */}
        <div
          ref={emblemRef}
          className="relative w-40 h-36 sm:w-48 sm:h-44 mb-4"
          style={{ clipPath: "inset(100% 0% 0% 0%)" }}
        >
          <Image
            src="/assets/brand/vanalya-logo-light.png"
            alt="Vanalya Resort"
            fill
            priority
            sizes="192px"
            className="object-contain"
          />
        </div>

        {/* Typed "Vanalya" Display Wordmark with Cursor */}
        <div className="font-serif text-5xl sm:text-6xl tracking-tight leading-none min-h-[1.1em] flex items-center justify-center">
          <span>{typedText}</span>
          <span className="inline-block w-[2px] h-10 sm:h-12 bg-[#B49A6D] ml-1 animate-pulse" />
        </div>

        <p
          ref={subtitleRef}
          className="mt-3 text-[11px] tracking-[0.38em] uppercase text-[#F5EEDB]/80 opacity-0"
        >
          RESORT
        </p>
      </div>
    </div>
  );
}
