"use client";

import { useEffect, useRef } from "react";

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export function ParallaxFrame({
  children,
  className = "",
  speed = 0.08,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSmallScreen = window.matchMedia("(max-width: 768px)").matches;

    if (prefersReducedMotion || isSmallScreen) return;

    let rafId = 0;

    const update = () => {
      const container = containerRef.current;
      const inner = innerRef.current;
      if (!container || !inner) return;

      const rect = container.getBoundingClientRect();
      const viewCenter = window.innerHeight / 2;
      const elCenter = rect.top + rect.height / 2;
      const offset = (viewCenter - elCenter) * speed;

      inner.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [speed]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div
        ref={innerRef}
        className="w-full h-full will-change-transform transition-transform duration-75 ease-out"
      >
        {children}
      </div>
    </div>
  );
}
