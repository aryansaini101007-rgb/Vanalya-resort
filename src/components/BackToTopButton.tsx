"use client";

import { ArrowUp } from "lucide-react";

export function BackToTopButton({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const handleClick = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  if (variant === "light") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#18351F] hover:text-[#354C32] underline-offset-4 hover:underline transition-colors"
      >
        <span>Back to top</span>
        <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className="w-9 h-9 rounded-full border border-[#FAF7EB]/35 text-[#FAF7EB] flex items-center justify-center hover:bg-[#FAF7EB] hover:text-[#18351F] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B58A]"
    >
      <ArrowUp className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
