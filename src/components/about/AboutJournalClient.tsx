"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ChevronDown, Droplets } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildDirectionsWhatsAppUrl } from "@/lib/whatsapp";
import {
  aboutExperiences,
  aboutMedia,
  luxuryGalleryItems,
} from "./aboutData";

gsap.registerPlugin(ScrollTrigger);

export function AboutJournalClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trailPathRef = useRef<SVGPathElement>(null);
  const [activeLuxuryIdx, setActiveLuxuryIdx] = useState(0);
  const [activeExpIdx, setActiveExpIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number | null>(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Hero line-by-line entrance
      gsap.fromTo(
        "[data-about-hero-line]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.11,
          ease: "power3.out",
          delay: 0.15,
        }
      );

      // Gentle parallax layers
      gsap.utils.toArray<HTMLElement>("[data-about-parallax]").forEach((el) => {
        const yPercent = Number(el.dataset.aboutParallax || "12");
        gsap.to(el, {
          yPercent,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // Masked photo reveals
      gsap.utils.toArray<HTMLElement>("[data-about-mask]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(10% 0% 10% 0% round 6px)", opacity: 0.2 },
          {
            clipPath: "inset(0% 0% 0% 0% round 6px)",
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // Staggered editorial copy reveals
      gsap.utils.toArray<HTMLElement>("[data-about-fade]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // Sequential Space. Privacy. Comfort. & Pause. Breathe. Reconnect.
      gsap.utils.toArray<HTMLElement>("[data-about-seq-group]").forEach((group) => {
        const items = group.querySelectorAll("[data-about-seq-item]");
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.18,
            ease: "power3.out",
            scrollTrigger: {
              trigger: group,
              start: "top 78%",
              once: true,
            },
          }
        );
      });

      // Progressive winding off-road trail draw
      if (trailPathRef.current) {
        const len = trailPathRef.current.getTotalLength();
        gsap.set(trailPathRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to(trailPathRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#offroad-section",
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.8,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const currentLuxury = luxuryGalleryItems[activeLuxuryIdx];

  return (
    <div ref={rootRef} className="overflow-x-clip bg-[#FAF7ED] text-[#262D28]">
      {/* ================================================================
          SECTION 1 — THE CINEMATIC INTRODUCTION
         ================================================================ */}
      <section
        aria-label="Introduction to Vanalya Farm Stay"
        className="relative min-h-[82dvh] sm:min-h-[92dvh] flex flex-col justify-end overflow-hidden bg-[#0C241A] text-[#FAF7ED] pt-28 pb-14 sm:pb-24"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div
            data-about-parallax="10"
            className="absolute -inset-y-16 inset-x-0"
          >
            <Image
              src={aboutMedia.heroAerial.src}
              alt={aboutMedia.heroAerial.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C241A]/92 via-[#0C241A]/35 to-[#0C241A]/42"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-10">
          <p
            data-about-hero-line
            className="text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#EADBBC] font-medium"
          >
            ABOUT VANALYA · RAJAJI NATIONAL PARK
          </p>

          <h1
            data-about-hero-line
            className="mt-4 font-serif text-[clamp(2.35rem,7.2vw,6.25rem)] font-normal leading-[1.02] tracking-tight text-[#FAF7ED] max-w-[14ch] sm:max-w-none"
          >
            Feel Like Yourself Again
          </h1>

          <p
            data-about-hero-line
            className="mt-4 sm:mt-6 max-w-lg text-sm sm:text-base text-[#FAF7ED]/88 leading-relaxed"
          >
            A luxury farm stay in the Rajaji foothills, where every day belongs
            to you.
          </p>

          <div data-about-hero-line className="mt-7 sm:mt-10">
            <a
              href="#our-story"
              className="group inline-flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#EADBBC] hover:text-[#FAF7ED] transition-colors"
            >
              <span>Discover Our Story</span>
              <span className="w-8 h-8 rounded-full border border-[#B49A6D]/60 flex items-center justify-center transition-transform duration-300 group-hover:translate-y-1">
                <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        {/* Seamless fade to Warm Parchment */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FAF7ED] to-transparent pointer-events-none"
        />
      </section>

      {/* ================================================================
          SECTION 2 — THE STORY OF VANALYA
         ================================================================ */}
      <section
        id="our-story"
        className="relative paper-surface bg-[#FAF7ED] py-24 lg:py-36 overflow-hidden"
      >
        {/* Delicate Botanical Line-Art Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute -top-6 -right-12 w-72 h-72 opacity-20 about-botanical-sway"
        >
          <Image
            src="/assets/botanical/sal-branch-sage.png"
            alt=""
            fill
            sizes="288px"
            className="object-contain"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Editorial Narrative */}
            <div className="lg:col-span-5 space-y-6 lg:pt-8 lg:pr-6" data-about-fade>
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#718262] font-medium">
                OUR STORY
              </p>
              <h2 className="font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-normal leading-[1.05] text-[#143C2B]">
                A Place for What Matters
              </h2>
              <div className="space-y-4 text-[15px] leading-[1.78] text-[#262D28]/85 max-w-[65ch]">
                <p>
                  In Village Bukandi, near Rishikesh, Vanalya brings thoughtful
                  comfort and warm hospitality to the Rajaji forest landscape.
                  Here, morning tea, long conversations and time together matter
                  more than the clock.
                </p>
              </div>
            </div>

            {/* Layered Asymmetrical Photography */}
            <div className="lg:col-span-7 relative pb-8 sm:pb-24 lg:pb-28">
              <div
                data-about-mask
                className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#EADBBC]/40 shadow-[0_24px_60px_rgba(20,60,43,0.1)]"
              >
                <div data-about-parallax="6" className="absolute -inset-y-8 inset-x-0">
                  <Image
                    src={aboutMedia.storyLandscape.src}
                    alt={aboutMedia.storyLandscape.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Overlapping Portrait Photo — kept cleanly inside the media column so it never overlaps text */}
              <div
                data-about-mask
                className="relative sm:absolute sm:bottom-0 sm:left-4 lg:left-6 mt-6 sm:mt-0 w-3/4 sm:w-[44%] lg:w-[40%] aspect-[3/4] overflow-hidden rounded-sm border-[6px] border-[#FAF7ED] shadow-[0_28px_65px_rgba(20,60,43,0.16)] bg-[#EADBBC]/40"
              >
                <Image
                  src={aboutMedia.storyPortrait.src}
                  alt={aboutMedia.storyPortrait.alt}
                  fill
                  sizes="(max-width: 1024px) 60vw, 24vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Brand Statement */}
          <div
            data-about-fade
            className="mt-16 lg:mt-24 pt-12 border-t border-[#B49A6D]/35 max-w-4xl mx-auto text-center"
          >
            <p className="font-serif italic text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.15] text-[#143C2B] font-normal">
              The real luxury is time.
            </p>
            <p className="mt-4 text-[11px] tracking-[0.24em] uppercase text-[#718262]">
              THE VANALYA WAY
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3 — FOREST & JUNGLE LIVING
         ================================================================ */}
      <section className="relative overflow-hidden bg-[#0C241A] text-[#FAF7ED] py-28 lg:py-40">
        <div className="absolute inset-0 overflow-hidden">
          <div data-about-parallax="12" className="absolute -inset-y-16 inset-x-0">
            <Image
              src={aboutMedia.forestBackdrop.src}
              alt={aboutMedia.forestBackdrop.alt}
              fill
              sizes="100vw"
              className="object-cover object-center opacity-55"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0C241A]/90 via-[#0C241A]/65 to-[#0C241A]/80"
          />
          {/* Seamless top & bottom fades into adjacent sections */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FAF7ED] via-[#FAF7ED]/40 to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#E4EBD8] via-[#E4EBD8]/40 to-transparent pointer-events-none"
          />
        </div>

        {/* Subtle Illustrated Elephant Motif */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute bottom-6 right-8 w-36 h-24 opacity-20 invert brightness-150"
        >
          <Image
            src="/assets/wildlife/sage-elephant.png"
            alt=""
            fill
            sizes="144px"
            className="object-contain"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6" data-about-fade>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#EADBBC]">
              THE FOREST
            </p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.03]">
              At Home in the Forest
            </h2>
            <div className="space-y-4 text-[15px] leading-[1.78] text-[#FAF7ED]/85 max-w-[60ch]">
              <p>
                Wake to birdsong, walk beneath the trees and enjoy seasonal
                waterfall access.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6" data-about-mask>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#EADBBC]/25 shadow-[0_28px_70px_rgba(0,0,0,0.4)]">
              <Image
                src={aboutMedia.forestInset.src}
                alt={aboutMedia.forestInset.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs font-serif italic text-[#EADBBC]/80">
              {aboutMedia.forestInset.caption}
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4 — THE MEANING OF LUXURY
         ================================================================ */}
      <section className="relative bg-gradient-to-b from-[#E4EBD8] via-[#EDF2E3] to-[#FAF7ED] py-24 lg:py-36 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6" data-about-fade>
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#718262] font-medium">
                OUR SANCTUARY
              </p>
              <h2 className="font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] font-normal leading-[1.05] text-[#143C2B]">
                Luxury, Naturally
              </h2>
              <div className="space-y-4 text-[15px] leading-[1.78] text-[#262D28]/85 max-w-[60ch]">
                <p>
                  Morning tea on the verandah, a swim with forest views and a
                  restful room to return to. Luxury feels effortless here.
                </p>
              </div>

              {/* Interactive Selector Buttons */}
              <div
                role="tablist"
                aria-label="Explore Vanalya property details"
                className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2.5 pt-4 pb-2 -mx-1 px-1"
              >
                {luxuryGalleryItems.map((item, idx) => {
                  const isActive = idx === activeLuxuryIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveLuxuryIdx(idx)}
                      className={`shrink-0 whitespace-nowrap px-4 py-2 text-xs tracking-[0.12em] uppercase transition-all duration-300 border ${
                        isActive
                          ? "bg-[#143C2B] text-[#FAF7ED] border-[#143C2B]"
                          : "bg-[#FAF7ED]/70 text-[#143C2B] border-[#143C2B]/20 hover:border-[#143C2B]/60"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Overlapping Gallery */}
            <div className="lg:col-span-7 space-y-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm shadow-[0_28px_70px_rgba(20,60,43,0.14)] bg-[#E4EBD8]">
                {luxuryGalleryItems.map((item, idx) => (
                  <Image
                    key={item.id}
                    src={item.photo.src}
                    alt={item.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={`object-cover transition-all duration-700 ${
                      idx === activeLuxuryIdx
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105 pointer-events-none"
                    }`}
                  />
                ))}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#143C2B]/15 pb-4">
                <p className="font-serif text-xl text-[#143C2B]">
                  {currentLuxury.label}
                </p>
                <p className="text-xs text-[#262D28]/75 sm:text-right">
                  {currentLuxury.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Sequential Highlights: Space. Privacy. Comfort. */}
          <div
            data-about-seq-group
            className="mt-20 lg:mt-28 grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-[#143C2B]/15 text-center md:text-left"
          >
            {["Space.", "Privacy.", "Comfort."].map((word) => (
              <p
                key={word}
                data-about-seq-item
                className="font-serif italic text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-[#143C2B]"
              >
                {word}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5 — PAUSE, BREATHE & RECONNECT
         ================================================================ */}
      <section className="relative lg:min-h-[78dvh] flex items-center bg-[#143C2B] text-[#FAF7ED] py-20 sm:py-24 lg:py-36 overflow-hidden">
        {/* Slow breathing ambient radial glow */}
        <div
          aria-hidden="true"
          className="about-breathe-glow pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78vw] h-[78vw] max-w-[900px] max-h-[900px] rounded-full bg-[radial-gradient(circle,rgba(180,154,109,0.22)_0%,rgba(20,60,43,0)_70%)]"
        />

        {/* Delicate golden botanical edge engravings */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute -top-10 -left-12 w-72 h-72 opacity-15 sepia brightness-125 about-botanical-sway"
        >
          <Image
            src="/assets/botanical/sal-branch-sage.png"
            alt=""
            fill
            sizes="288px"
            className="object-contain"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute -bottom-10 -right-12 w-72 h-72 opacity-15 sepia brightness-125 -scale-x-100 about-botanical-sway"
        >
          <Image
            src="/assets/botanical/sal-branch-sage.png"
            alt=""
            fill
            sizes="288px"
            className="object-contain"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-10 text-center space-y-8 sm:space-y-10">
          <p className="text-[11px] tracking-[0.26em] uppercase text-[#EADBBC]">
            TIME FOR YOURSELF
          </p>

          <div
            data-about-seq-group
            className="space-y-1 font-serif text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.96] font-normal text-[#FAF7ED]"
          >
            <p data-about-seq-item>Pause.</p>
            <p data-about-seq-item className="italic text-[#EADBBC]">
              Breathe.
            </p>
            <p data-about-seq-item>Unwind.</p>
          </div>

          <div
            data-about-fade
            className="mx-auto max-w-[54ch] text-[15px] sm:text-base leading-[1.8] text-[#FAF7ED]/88 pt-2"
          >
            <p>
              Read beneath the trees, take a quiet walk or enjoy a day with no
              plans.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6 — THE THRILL OF OFF-ROADING
         ================================================================ */}
      <section
        id="offroad-section"
        className="relative bg-[#EADBBC]/45 py-24 lg:py-36 overflow-hidden"
      >
        {/* Topographic Contour Lines & Animated Winding Trail */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 600"
          fill="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-50 480 C 200 420, 320 180, 620 260 C 900 340, 1020 120, 1250 180"
            stroke="#718262"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <path
            d="M-50 530 C 220 470, 340 240, 640 310 C 920 380, 1050 180, 1260 240"
            stroke="#718262"
            strokeWidth="1"
            strokeOpacity="0.3"
          />
          <path
            ref={trailPathRef}
            d="M-30 510 C 180 440, 260 230, 540 285 C 760 330, 920 130, 1230 190"
            stroke="#143C2B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6" data-about-fade>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#785538] font-medium">
              THE JOURNEY
            </p>
            <h2 className="font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] font-normal leading-[1.06] text-[#143C2B]">
              The Adventure Begins on the Road
            </h2>
            <div className="space-y-4 text-[15px] leading-[1.78] text-[#262D28]/85 max-w-[60ch]">
              <p>
                The off-road approach brings you closer to the forest. Before
                travelling,{" "}
                <a
                  href={buildDirectionsWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#143C2B] font-medium underline underline-offset-4 hover:text-[#785538] transition-colors"
                >
                  ask our team
                </a>{" "}
                about current road conditions, suitable vehicles and arrival
                arrangements.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
            <div
              data-about-mask
              className="sm:col-span-7 relative aspect-[4/5] overflow-hidden rounded-sm shadow-[0_24px_55px_rgba(20,60,43,0.14)]"
            >
              <Image
                src={aboutMedia.offroadPrimary.src}
                alt={aboutMedia.offroadPrimary.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover"
              />
            </div>
            <div
              data-about-mask
              className="sm:col-span-5 relative aspect-[3/4] overflow-hidden rounded-sm shadow-[0_20px_50px_rgba(20,60,43,0.12)] sm:mb-8"
            >
              <Image
                src={aboutMedia.offroadSecondary.src}
                alt={aboutMedia.offroadSecondary.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 24vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7 — THE VANALYA EXPERIENCE
         ================================================================ */}
      <section className="relative bg-[#FAF7ED] py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl space-y-4 mb-14 lg:mb-20" data-about-fade>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#718262] font-medium">
              THE VANALYA EXPERIENCE
            </p>
            <h2 className="font-serif text-[clamp(2.4rem,4.8vw,4.2rem)] font-normal leading-[1.06] text-[#143C2B]">
              Moments You Take Home
            </h2>
          </div>

          {/* Desktop: Interactive Editorial List + Sticky Preview */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-7 border-t border-[#143C2B]/15 divide-y divide-[#143C2B]/15">
              {aboutExperiences.map((item, idx) => {
                const isActive = idx === activeExpIdx;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onMouseEnter={() => setActiveExpIdx(idx)}
                    onFocus={() => setActiveExpIdx(idx)}
                    onClick={() => setActiveExpIdx(idx)}
                    aria-pressed={isActive}
                    className={`w-full text-left py-7 flex items-start gap-6 transition-all duration-300 group ${
                      isActive ? "pl-3" : "hover:pl-2"
                    }`}
                  >
                    <span
                      className={`text-xs font-medium tracking-[0.18em] pt-2 tabular-nums transition-colors ${
                        isActive ? "text-[#B49A6D]" : "text-[#718262]/70"
                      }`}
                    >
                      {item.number}
                    </span>
                    <div className="space-y-1.5 flex-1">
                      <h3
                        className={`font-serif text-3xl font-normal transition-colors ${
                          isActive
                            ? "text-[#143C2B]"
                            : "text-[#262D28]/65 group-hover:text-[#143C2B]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed max-w-lg transition-colors ${
                          isActive ? "text-[#262D28]/85" : "text-[#262D28]/55"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 sticky top-28 space-y-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm shadow-[0_28px_70px_rgba(20,60,43,0.14)] bg-[#143C2B]">
                {aboutExperiences.map((item, idx) =>
                  item.photo ? (
                    <Image
                      key={item.number}
                      src={item.photo.src}
                      alt={item.photo.alt}
                      fill
                      sizes="38vw"
                      className={`object-cover transition-all duration-700 ${
                        idx === activeExpIdx
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-105 pointer-events-none"
                      }`}
                    />
                  ) : (
                    <div
                      key={item.number}
                      aria-hidden={idx !== activeExpIdx}
                      className={`absolute inset-0 flex flex-col items-center justify-center px-8 text-center bg-[radial-gradient(ellipse_at_50%_30%,#214B36_0%,#143C2B_58%,#0C241A_100%)] text-[#FAF7ED] transition-opacity duration-500 ${
                        idx === activeExpIdx
                          ? "opacity-100"
                          : "opacity-0 pointer-events-none"
                      }`}
                    >
                      <span className="w-12 h-12 rounded-full border border-[#EADBBC]/40 flex items-center justify-center mb-5">
                        <Droplets className="w-5 h-5 text-[#EADBBC]" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <p className="text-[11px] tracking-[0.24em] uppercase text-[#EADBBC]">
                        Seasonal Access
                      </p>
                      <p className="mt-3 font-serif text-3xl text-[#FAF7ED]">
                        Seasonal Waterfall Access
                      </p>
                      <p className="mt-3 text-sm text-[#FAF7ED]/80 max-w-xs leading-relaxed">
                        Ask our team about current conditions for your travel
                        dates.
                      </p>
                    </div>
                  )
                )}
              </div>
              <p className="text-xs font-serif italic text-[#718262]">
                {aboutExperiences[activeExpIdx].caption}
              </p>
            </div>
          </div>

          {/* Mobile & Tablet: Accessible Expandable Editorial Rows */}
          <div className="lg:hidden border-t border-[#143C2B]/15 divide-y divide-[#143C2B]/15">
            {aboutExperiences.map((item, idx) => {
              const isOpen = mobileOpenIdx === idx;
              return (
                <div key={item.number} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setMobileOpenIdx(isOpen ? null : idx)}
                    className="w-full text-left flex items-center justify-between gap-4"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs tracking-[0.16em] text-[#B49A6D] tabular-nums">
                        {item.number}
                      </span>
                      <h3 className="font-serif text-2xl text-[#143C2B] font-normal">
                        {item.title}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#143C2B] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="pt-4 space-y-4">
                      <p className="text-sm text-[#262D28]/85 leading-relaxed">
                        {item.description}
                      </p>
                      {item.photo ? (
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#EADBBC]/40">
                          <Image
                            src={item.photo.src}
                            alt={item.photo.alt}
                            fill
                            sizes="100vw"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[radial-gradient(ellipse_at_50%_30%,#214B36_0%,#143C2B_58%,#0C241A_100%)] text-[#FAF7ED] flex flex-col items-center justify-center px-6 text-center">
                          <span className="w-10 h-10 rounded-full border border-[#EADBBC]/40 flex items-center justify-center mb-3">
                            <Droplets className="w-4 h-4 text-[#EADBBC]" strokeWidth={1.5} aria-hidden="true" />
                          </span>
                          <p className="text-[10px] tracking-[0.22em] uppercase text-[#EADBBC]">
                            Seasonal Access
                          </p>
                          <p className="mt-1.5 font-serif text-xl text-[#FAF7ED]">
                            Seasonal Waterfall Access
                          </p>
                          <p className="mt-1.5 text-xs text-[#FAF7ED]/80 max-w-xs">
                            Ask our team about current conditions for your
                            travel dates.
                          </p>
                        </div>
                      )}
                      <p className="text-xs font-serif italic text-[#718262]">
                        {item.caption}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
