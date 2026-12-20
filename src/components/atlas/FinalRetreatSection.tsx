import Image from "next/image";
import Link from "next/link";
import { atlasIllustrations, mediaAssets } from "@/config/content";

export function FinalRetreatSection() {
  return (
    <section className="relative paper-surface pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Top-right overhanging botanical branch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 w-64 sm:w-80 aspect-square opacity-50 animate-leaf-sway atlas-illustration z-20"
      >
        <Image
          src={atlasIllustrations.salBranch}
          alt=""
          fill
          sizes="320px"
          className="object-contain"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs tracking-[0.22em] uppercase text-olive font-medium">
              Plate VIII · Reservations
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-charcoal leading-[1.06]">
              Your forest retreat awaits.
            </h2>
            <p className="text-base text-earth leading-relaxed">
              Share your preferred dates and party details. Our hospitality desk
              prepares every stay individually—from transfers to private forest
              dining.
            </p>
            <div className="pt-2">
              <Link
                href="/reservations"
                className="inline-flex items-center justify-center bg-forest text-ivory px-8 py-4 text-sm font-medium tracking-wide hover:bg-pine transition-colors"
              >
                Plan your stay
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[16/10] organic-mask-atlas bg-parchment overflow-hidden">
              <Image
                src={mediaAssets.hero.src}
                alt="Panoramic forest sanctuary at Vanalya Resort"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-ivory/35 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
