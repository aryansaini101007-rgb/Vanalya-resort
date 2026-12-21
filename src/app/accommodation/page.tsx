import type { Metadata } from "next";
import Image from "next/image";
import { Clock } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ReservationTrigger } from "@/components/reservation/ReservationTrigger";
import { accommodations, atlasIllustrations } from "@/config/content";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Stay & Accommodation",
  description:
    "Explore private forest villas and riverstone pavilions at Vanalya Resort near Rajaji National Park, Uttarakhand.",
  alternates: { canonical: "/accommodation" },
};

export default function AccommodationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sanctuary Residences"
        title="Stay among the trees."
        subtitle="Private villas and woodland pavilions crafted with seasoned teak, hand-dressed river stone, and open thresholds to the forest."
      />

      <section className="paper-surface py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-24">
          {accommodations.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-20 border-b border-charcoal/10 last:border-b-0 last:pb-0"
            >
              <div className="lg:col-span-7 space-y-3">
                <div className="relative aspect-[16/10] organic-mask-atlas bg-parchment overflow-hidden">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-earth font-serif italic">
                  {item.image.caption}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="relative w-20 h-20 atlas-illustration opacity-80">
                  <Image
                    src={atlasIllustrations.salBranch}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
                <p className="text-xs tracking-[0.18em] uppercase text-walnut">
                  {item.category}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                  {item.title}
                </h2>
                <p className="text-base text-earth leading-relaxed">
                  {item.description}
                </p>

                <ul className="space-y-2.5 pt-4 border-t border-charcoal/10 text-sm text-charcoal">
                  {item.features.map((feat) => (
                    <li key={feat} className="flex items-baseline gap-3">
                      <span className="w-1.5 h-1.5 bg-olive shrink-0 -translate-y-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <ReservationTrigger
                    className="inline-flex items-center justify-center rounded-full bg-forest text-ivory px-7 py-3.5 text-sm font-medium hover:bg-pine transition-colors"
                  >
                    Enquire for Dates
                  </ReservationTrigger>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Check-in & Check-out Strip */}
      <section className="border-t border-charcoal/10 bg-[#FAF7EB] py-14">
        <div className="mx-auto max-w-5xl px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex flex-wrap items-center gap-x-12 gap-y-5">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-forest mt-0.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-earth">Check-in</p>
                <p className="font-serif text-2xl text-charcoal leading-tight mt-0.5">
                  {siteConfig.timings.checkInDisplay}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-forest mt-0.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-earth">Check-out</p>
                <p className="font-serif text-2xl text-charcoal leading-tight mt-0.5">
                  {siteConfig.timings.checkOutDisplay}
                </p>
              </div>
            </div>
          </div>
          <p className="text-xs text-earth leading-relaxed max-w-xs">
            {siteConfig.timings.note}
          </p>
        </div>
      </section>
    </>
  );
}
