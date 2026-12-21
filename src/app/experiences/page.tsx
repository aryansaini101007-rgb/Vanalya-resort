import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { ReservationTrigger } from "@/components/reservation/ReservationTrigger";
import { experiences } from "@/config/content";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Curated forest experiences at Vanalya Resort — forest drives, birdwatching, botanical walks, lantern dining, and quiet courtyard rest.",
  alternates: { canonical: "/experiences" },
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Forest Experiences"
        title="Discover the rhythm of the forest."
        subtitle="Days paced around dawn light, seasonal trails, and quiet evenings beneath the sal canopy."
      />

      <section className="paper-surface py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-24">
          {experiences.map((exp, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={exp.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/10] organic-mask-atlas bg-parchment overflow-hidden">
                    <Image
                      src={exp.image.src}
                      alt={exp.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${
                    reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative w-24 h-24 atlas-illustration">
                    <Image
                      src={exp.illustration}
                      alt={exp.illustrationAlt}
                      fill
                      sizes="96px"
                      className="object-contain"
                    />
                  </div>
                  <p className="text-xs tracking-[0.18em] uppercase text-walnut">
                    {exp.category} · {exp.timing}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                    {exp.title}
                  </h2>
                  <p className="text-base text-earth leading-relaxed max-w-xl">
                    {exp.description}
                  </p>
                </div>
              </article>
            );
          })}

          <div className="bg-parchment border border-charcoal/12 p-8 lg:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                Tailored seasonal itineraries
              </h2>
              <p className="text-sm text-earth leading-relaxed">
                Share your interests—birding, private forest dining, or quiet
                family time—when submitting your reservation enquiry.
              </p>
            </div>
            <ReservationTrigger
              className="inline-flex items-center justify-center rounded-full bg-forest text-ivory px-7 py-3.5 text-sm font-medium hover:bg-pine transition-colors shrink-0"
            >
              Plan Your Stay
            </ReservationTrigger>
          </div>
        </div>
      </section>
    </>
  );
}
