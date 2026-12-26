import type { Metadata } from "next";
import Image from "next/image";
import { BedDouble, Clock, Maximize2, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ReservationTrigger } from "@/components/reservation/ReservationTrigger";
import { VillaInteriorsPreview } from "@/components/VillaInteriorsPreview";
import { buildPageMetadata } from "@/lib/seo";
import { accommodations, atlasIllustrations } from "@/config/content";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/accommodation",
  title: "Luxury Forest Stay near Rajaji | Vanalya Farm Stay",
  description:
    "Explore Canopy Villas and Riverstone Pavilions at Vanalya Farm Stay near Rajaji National Park. Enquire about room availability, tariffs and inclusions.",
  imagePath: "/assets/images/resort/vanalya-cottage-exterior-front.webp",
  imageAlt: "Forest villa with a timber verandah at Vanalya Farm Stay",
});

const roomButtonLabels: Record<string, string> = {
  "canopy-villas": "Enquire for Canopy Villas",
  "riverstone-pavilions": "Enquire for Riverstone Pavilions",
};

export default function AccommodationPage() {
  return (
    <>
      <PageHeader
        eyebrow="LUXURY STAYS · RAJAJI NATIONAL PARK"
        title="Your Own Corner of the Forest"
        subtitle="Private forest and garden 1BHK villas, with a pool, seasonal waterfall access and beautiful forest views."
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

                {item.specs && (
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-charcoal/10 text-sm">
                    <div className="flex items-start gap-2.5">
                      <Maximize2
                        className="w-4 h-4 text-forest shrink-0 mt-0.5"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-[10px] font-medium tracking-[0.16em] uppercase text-forest/75">
                          Room Size
                        </dt>
                        <dd className="mt-1 text-forest font-medium leading-snug">
                          <span className="block">{item.specs.carpetArea}</span>
                          <span className="block text-xs text-forest/80 font-normal">
                            {item.specs.superArea}
                          </span>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <BedDouble
                        className="w-4 h-4 text-forest shrink-0 mt-0.5"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-[10px] font-medium tracking-[0.16em] uppercase text-forest/75">
                          Bed
                        </dt>
                        <dd className="mt-1 text-forest font-medium leading-snug">
                          {item.specs.bed}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Users
                        className="w-4 h-4 text-forest shrink-0 mt-0.5"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-[10px] font-medium tracking-[0.16em] uppercase text-forest/75">
                          Maximum Guests
                        </dt>
                        <dd className="mt-1 text-forest font-medium leading-snug">
                          {item.specs.maxGuests}
                        </dd>
                      </div>
                    </div>
                  </dl>
                )}

                <div className="pt-2">
                  <ReservationTrigger
                    prefill={{ roomType: item.title }}
                    className="inline-flex items-center justify-center rounded-full bg-forest text-ivory px-7 py-3.5 text-sm font-medium hover:bg-pine transition-colors"
                  >
                    {roomButtonLabels[item.id] ?? `Enquire for ${item.title}`}
                  </ReservationTrigger>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20">
          <VillaInteriorsPreview />
        </div>

        <div className="mx-auto max-w-5xl px-6 lg:px-10 pt-16 text-center">
          <p className="text-sm sm:text-base text-earth leading-relaxed">
            Share your dates and guests for room availability, tariffs and
            inclusions.
          </p>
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
            Early check-in or late check-out? Speak to our team in advance.
            Subject to availability.
          </p>
        </div>
      </section>
    </>
  );
}
