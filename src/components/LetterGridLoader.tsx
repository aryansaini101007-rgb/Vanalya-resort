"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

export function LetterGridLoader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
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

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimer);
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

      // Smooth upward curtain reveal into the hero (original timing preserved)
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

      <div className="relative z-10 flex items-center justify-center select-none px-6">
        {/* Complete Official Vanalya Logo — centred with no separate text */}
        <div
          ref={emblemRef}
          className="relative w-44 h-40 sm:w-52 sm:h-48"
          style={{ clipPath: "inset(100% 0% 0% 0%)" }}
        >
          <Image
            src="/assets/brand/vanalya-logo-light.png"
            alt="Vanalya Farm Stay"
            fill
            priority
            sizes="208px"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
