import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { mediaAssets } from "@/config/content";

export function FinalBookingCta() {
  return (
    <section
      aria-label="Plan your stay at Vanalya"
      className="relative min-h-[520px] lg:min-h-[600px] bg-pine text-ivory overflow-hidden flex items-center"
    >
      <Image
        src={mediaAssets.hero.src}
        alt="Vanalya forest sanctuary nestled among misty sal trees"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Subtle localized contrast gradient on left side */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-pine/80 via-pine/40 to-transparent pointer-events-none"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-xl space-y-6">
          <p className="text-xs tracking-[0.22em] uppercase text-gold">
            Rajaji National Park · Uttarakhand
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.06]">
            Your escape into the forest awaits.
          </h2>
          <p className="text-base text-ivory/85 leading-relaxed max-w-md">
            Share your preferred dates and our reservations desk will craft a
            tailored stay arrangement for your visit.
          </p>
          <div className="pt-2">
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2.5 bg-ivory text-forest px-8 py-4 text-sm font-medium tracking-wide hover:bg-parchment transition-colors"
            >
              <span>Plan Your Stay</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
