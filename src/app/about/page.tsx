import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { mediaAssets } from "@/config/content";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Vanalya",
  description:
    "Learn about Vanalya Resort — a private forest sanctuary in Rajaji National Park, Uttarakhand, built with natural timber, stone, and quiet hospitality.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Vanalya"
        title="A private forest sanctuary rooted in stillness."
        subtitle="Set beside the sal woodlands of Rajaji National Park, Vanalya is shaped by natural materials, unhurried hospitality, and deep respect for the surrounding landscape."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="image-frame relative aspect-[3/4]">
                <Image
                  src={mediaAssets.intro.src}
                  alt={mediaAssets.intro.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-earth">{mediaAssets.intro.caption}</p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-10 lg:pt-4">
            <Reveal delayMs={80}>
              <div className="space-y-5 max-w-2xl">
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                  Designed to recede into the trees
                </h2>
                <p className="text-base text-earth leading-relaxed">
                  Vanalya was envisioned for travellers seeking genuine quiet rather
                  than spectacle. Every structure is proportioned to preserve mature
                  canopy, invite cross-breezes from the Shiwalik foothills, and
                  frame changing light from dawn mist to lantern-lit dusk.
                </p>
                <p className="text-base text-earth leading-relaxed">
                  Hand-dressed river stone, seasoned teak, and breathable lime
                  plasters age gracefully alongside the forest, creating spaces
                  that feel grounded, tactile, and deeply private.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="border-t border-charcoal/10 pt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-charcoal">
                    Unforced Hospitality
                  </h3>
                  <p className="text-sm text-earth leading-relaxed">
                    Attentive yet unobtrusive service tailored to your rhythm—whether
                    you prefer early-morning naturalist walks or quiet afternoons on
                    your private veranda.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-charcoal">
                    Low-Impact Presence
                  </h3>
                  <p className="text-sm text-earth leading-relaxed">
                    Thoughtful site planning, warm shielded exterior lighting, and
                    local sourcing help protect the nocturnal calm of the forest edge.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={180}>
              <div className="bg-forest text-ivory p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <Image
                    src={siteConfig.brand.logoPath}
                    alt="Vanalya Resort crest"
                    width={72}
                    height={72}
                    className="w-16 h-16 object-cover border border-ivory/15 shrink-0"
                  />
                  <div>
                    <p className="font-serif text-2xl">{siteConfig.brand.fullName}</p>
                    <p className="text-xs text-ivory/70 mt-1">
                      {siteConfig.brand.locationShort}
                    </p>
                  </div>
                </div>
                <Link
                  href="/reservations"
                  className="inline-flex items-center justify-center bg-ivory text-forest px-6 py-3 text-sm font-medium hover:bg-beige transition-colors shrink-0"
                >
                  Plan a Stay
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
