"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ReservationTrigger } from "@/components/reservation/ReservationTrigger";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { accommodations, mediaAssets } from "@/config/content";

gsap.registerPlugin(ScrollTrigger);

interface StayIdeaCard {
  id: string;
  label: string;
  title: string;
  description: string;
  theme: "ivory" | "beige" | "dark";
  image: { src: string; alt: string };
}

const stayIdeas: StayIdeaCard[] = [
  {
    id: "idea-family",
    label: "FAMILY",
    title: "Family Escapes",
    description:
      "From playful afternoons to joyful celebrations, rediscover the simple pleasure of spending meaningful time together in nature.",
    theme: "ivory",
    image: {
      src: "/assets/images/family/vanalya-family-petal-celebration.webp",
      alt: "Family tossing pink flower petals in celebration beneath the thatched pavilion at Vanalya Farm Stay",
    },
  },
  {
    id: "idea-couples",
    label: "COUPLES",
    title: "Time for Two",
    description:
      "Wake slowly, share a quiet moment away from the rush and make room for each other.",
    theme: "beige",
    image: accommodations[0].image,
  },
  {
    id: "idea-personal",
    label: "PERSONAL RETREAT",
    title: "A Break for Yourself",
    description:
      "Bring a book, take a walk or visit the waterfall when access is open. Spend a day entirely on your terms.",
    theme: "dark",
    image: mediaAssets.cinematic,
  },
];

export function GuestStoriesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeIdea = stayIdeas[activeIdx] ?? stayIdeas[0];

  return (
    <section
      ref={sectionRef}
      aria-label="Your escape, your way"
      className="bg-[#FAF6E7] text-[#10110E] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-7">
        {/* Main Cinematic Banner */}
        <div className="relative min-h-[440px] sm:min-h-[510px] rounded-2xl overflow-hidden bg-[#10110E] text-[#FAF6E7] flex flex-col justify-between p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(16,17,14,0.16)]">
          <div
            ref={bgParallaxRef}
            aria-hidden="true"
            className="absolute -inset-y-10 inset-x-0 pointer-events-none"
          >
            {stayIdeas.map((idea, idx) => (
              <Image
                key={idea.id}
                src={idea.image.src}
                alt={idea.image.alt}
                fill
                sizes="100vw"
                className={`object-cover object-center transition-all duration-1000 ease-out ${
                  idx === activeIdx
                    ? "opacity-100 scale-105"
                    : "opacity-0 scale-100"
                }`}
              />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#10110E]/60 via-[#10110E]/20 to-[#10110E]/80"
          />

          <div className="relative z-10 max-w-xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#CEED59] mb-3">
              YOUR ESCAPE, YOUR WAY
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal tracking-tight leading-[1.06]">
              Make the Forest Your Own
            </h2>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-12">
            {/* Selected Stay Idea Content Box */}
            <div
              key={activeIdea.id}
              className="max-w-lg rounded-2xl bg-[#10110E]/65 backdrop-blur-md border border-white/15 p-6 sm:p-7 space-y-3"
            >
              <p className="text-xs tracking-[0.16em] uppercase text-[#CEED59]">
                {activeIdea.label}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FAF6E7]">
                {activeIdea.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#FAF6E7]/85">
                {activeIdea.description}
              </p>
            </div>

            <ReservationTrigger
              className="group inline-flex items-center gap-3 rounded-full bg-[#FAF6E7] text-[#10110E] pl-5 pr-2 py-2 text-xs font-medium tracking-wide self-start lg:self-end hover:bg-[#CEED59] transition-colors"
            >
              <span>Plan Your Escape</span>
              <span className="w-7 h-7 rounded-full bg-[#10110E] text-[#CEED59] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </ReservationTrigger>
          </div>
        </div>

        {/* 3 Selectable Stay Idea Cards */}
        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
          {stayIdeas.map((idea, idx) => {
            const isSelected = idx === activeIdx;
            const innerBg =
              idea.theme === "dark"
                ? "bg-[#10110E] text-[#FAF6E7]"
                : idea.theme === "beige"
                ? "bg-[#F0DFB9] text-[#10110E]"
                : "bg-[#FFFDF8] text-[#10110E]";

            return (
              <div
                key={idea.id}
                className={`w-[80vw] max-w-[320px] md:w-auto md:max-w-none shrink-0 snap-center rounded-[20px] transition-all duration-300 ${
                  isSelected
                    ? "p-[2px] stay-card-gradient-border -translate-y-1 shadow-[0_20px_45px_rgba(16,17,14,0.14)]"
                    : "p-[1px] bg-[#10110E]/12 hover:-translate-y-0.5 shadow-sm"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`w-full h-full text-left rounded-[18px] p-6 sm:p-7 flex flex-col justify-between min-h-[210px] transition-colors ${innerBg}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <span
                        className={`block text-[11px] tracking-[0.16em] uppercase ${
                          idea.theme === "dark" ? "text-[#CEED59]" : "text-[#53563B]"
                        }`}
                      >
                        {idea.label}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold leading-snug">
                        {idea.title}
                      </h3>
                    </div>

                    <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-current/15">
                      <Image
                        src={idea.image.src}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <p
                    className={`mt-5 text-sm leading-relaxed ${
                      idea.theme === "dark" ? "text-[#FAF6E7]/80" : "text-[#53563B]"
                    }`}
                  >
                    {idea.description}
                  </p>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
