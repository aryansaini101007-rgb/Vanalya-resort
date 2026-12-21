"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatLiveSummary } from "./types";

interface ReservationImagePanelProps {
  checkIn: string;
  checkOut: string;
  adults: number;
  childrenCount: number;
  compactMobile?: boolean;
}

export function ReservationImagePanel({
  checkIn,
  checkOut,
  adults,
  childrenCount,
  compactMobile = false,
}: ReservationImagePanelProps) {
  const summary = formatLiveSummary(checkIn, checkOut, adults, childrenCount);

  if (compactMobile) {
    return (
      <div className="relative h-36 sm:h-40 w-full shrink-0 overflow-hidden bg-[#103B25]">
        <Image
          src="/assets/images/resort/vanalya-cottage-exterior-front.webp"
          alt="Forest cottage exterior and shaded timber veranda at Vanalya Resort"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#103B25]/85 via-[#103B25]/30 to-[#103B25]/45"
        />

        {/* Official Light Logo */}
        <div className="absolute top-3.5 left-4 z-10">
          <Image
            src={siteConfig.brand.logoLightTransparent}
            alt="Vanalya Resort"
            width={110}
            height={56}
            className="h-10 w-auto object-contain drop-shadow-sm"
          />
        </div>

        {/* Compact Caption */}
        <div className="absolute bottom-3 left-4 right-4 z-10 text-[#FAF7EF]">
          <p className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-[#FAF7EF]/85">
            <MapPin className="w-3 h-3 text-[#C6A875]" strokeWidth={1.6} aria-hidden="true" />
            <span>Rishikesh, Uttarakhand</span>
          </p>
          <p className="font-serif text-xl leading-tight mt-0.5">
            Your forest escape <span className="italic">awaits.</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative hidden md:flex md:flex-col md:justify-between w-full h-full min-h-[560px] overflow-hidden bg-[#103B25] p-8 lg:p-10 text-[#FAF7EF]">
      <Image
        src="/assets/images/resort/vanalya-cottage-exterior-front.webp"
        alt="Forest cottage exterior and shaded timber veranda at Vanalya Resort"
        fill
        priority
        sizes="(max-width: 1280px) 42vw, 540px"
        className="object-cover object-[50%_58%] transition-transform duration-1000 ease-out"
      />
      {/* Subtle cinematic dark-green overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,59,37,0.42)_0%,rgba(16,59,37,0.08)_40%,rgba(10,24,17,0.82)_100%)]"
      />

      {/* Top-left Official Light Logo */}
      <div className="relative z-10">
        <Image
          src={siteConfig.brand.logoLightTransparent}
          alt="Vanalya Resort official emblem"
          width={150}
          height={78}
          className="h-14 lg:h-16 w-auto object-contain drop-shadow-sm"
        />
      </div>

      {/* Bottom-left Location, Heading & Live Summary */}
      <div className="relative z-10 space-y-3.5">
        <p className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.22em] uppercase text-[#FAF7EF]/90">
          <MapPin className="w-3.5 h-3.5 text-[#C6A875]" strokeWidth={1.6} aria-hidden="true" />
          <span>Rishikesh, Uttarakhand</span>
        </p>

        <h2 className="font-serif text-4xl lg:text-[2.85rem] font-normal leading-[1.03] text-[#FAF7EF]">
          Your forest escape
          <br />
          <span className="italic">awaits.</span>
        </h2>

        <div className="h-px w-full bg-[#FAF7EF]/35" aria-hidden="true" />

        <p
          aria-live="polite"
          className="text-sm font-medium tracking-wide text-[#FAF7EF]/95 tabular-nums"
        >
          {summary}
        </p>
      </div>
    </div>
  );
}
