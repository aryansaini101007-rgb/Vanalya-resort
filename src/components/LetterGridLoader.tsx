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

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem("vanalya_loader_seen") === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReducedMotion || alreadySeen) {
      overlay.style.display = "none";
      return;
    }

    const finish = () => {
      try {
        window.sessionStorage.setItem("vanalya_loader_seen", "1");
      } catch {
        // Ignore storage restrictions
      }
      setDone(true);
    };

    // Tight failsafe so the loader can never linger or block interaction
    const safetyTimer = window.setTimeout(finish, 1200);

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
          { clipPath: "inset(100% 0% 0% 0%)", scale: 0.96, opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            opacity: 1,
            duration: 0.42,
            ease: "power2.out",
          },
          0
        );
      }

      // Snappy upward curtain reveal into the hero (~0.90s total)
      tl.to(
        overlay,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.38,
          ease: "power3.inOut",
        },
        0.52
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
      className="fixed inset-0 z-50 pointer-events-none bg-[#10291F] text-[#F5EEDB] flex items-center justify-center overflow-hidden"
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
