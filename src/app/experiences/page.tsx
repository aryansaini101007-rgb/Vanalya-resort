import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { ExperiencesEnquiryBar } from "@/components/ExperiencesEnquiryBar";
import { WildlifeSection } from "@/components/WildlifeSection";
import { buildPageMetadata } from "@/lib/seo";
import { atlasIllustrations } from "@/config/content";

export const metadata: Metadata = buildPageMetadata({
  path: "/experiences",
  title: "Experiences near Rajaji National Park | Vanalya Farm Stay",
  description:
    "Discover seasonal waterfall access, forest walks, birdwatching, a pool and dining near Rajaji National Park. Plan your stay and enquire about safaris.",
  imagePath: "/assets/images/resort/vanalya-seasonal-waterfall.webp",
  imageAlt: "Seasonal waterfall access at Vanalya Farm Stay",
});

const experienceCards = [
  {
    id: "seasonal-waterfall-access",
    label: "AT VANALYA",
    title: "Seasonal Waterfall Access",
    description:
      "Listen to the sound of falling water and enjoy a quiet moment in nature, away from the everyday.",
    illustration: atlasIllustrations.salBranch,
    image: {
      src: "/assets/images/resort/vanalya-seasonal-waterfall.webp",
      alt: "Seasonal waterfall access at Vanalya Farm Stay",
    },
  },
  {
    id: "rajaji-national-park-safari",
    label: "NEARBY · SUBJECT TO AVAILABILITY",
    title: "Rajaji National Park Safari",
    description:
      "Explore Rajaji’s forest landscapes on an authorised safari. Ask our team about available options.",
    illustration: atlasIllustrations.shiwalikAtlas,
    image: {
      src: "/assets/images/resort/vanalya-shiwalik-golden-hour.webp",
      alt: "Forest valley at sunrise",
    },
  },
  {
    id: "birdwatching",
    label: "BEST ENJOYED AT DAWN",
    title: "Birdwatching",
    description:
      "Listen to the forest wake at first light. Look for colourful birds in the trees around you.",
    illustration: atlasIllustrations.hornbill,
    image: {
      src: "/assets/images/resort/vanalya-river-valley-clouds.webp",
      alt: "Misty forest valley",
    },
  },
  {
    id: "nature-walks",
    label: "AT A GENTLE PACE",
    title: "Nature Walks",
    description:
      "Follow permitted trails beneath the trees, breathe in the fresh forest air and enjoy the simple pleasure of a quiet walk.",
    illustration: atlasIllustrations.salBranch,
    image: {
      src: "/assets/images/resort/vanalya-forest-woodland-stream.webp",
      alt: "Shaded forest trail",
    },
  },
  {
    id: "forest-dining",
    label: "SAVOUR THE MOMENT",
    title: "Forest Dining",
    description:
      "Enjoy a delicious meal, take your time and share good conversations surrounded by nature.",
    illustration: atlasIllustrations.brassLantern,
    image: {
      src: "/assets/images/family/vanalya-family-table-lunch.webp",
      alt: "Guests sharing a warm outdoor meal together at Vanalya Farm Stay",
    },
  },
  {
    id: "poolside-relaxation",
    label: "TIME FOR YOURSELF",
    title: "Poolside Relaxation",
    description:
      "Take a dip, settle in with a book or enjoy a peaceful afternoon by the pool with the forest as your backdrop.",
    illustration: atlasIllustrations.spottedDeer,
    image: {
      src: "/assets/images/resort/vanalya-pool-pavilion-ridge.webp",
      alt: "Outdoor pool beside a forest-facing seating area",
    },
  },
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader
        eyebrow="EXPERIENCES · RAJAJI NATIONAL PARK"
        title="Forest Experiences, Your Way"
        subtitle="Spend your days enjoying seasonal waterfall access, relaxing among the trees or by the pool. Explore the wild beauty of Rajaji at your own pace."
      />

      <section className="paper-surface py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-24">
          {experienceCards.map((exp, idx) => {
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
                      alt=""
                      fill
                      sizes="96px"
                      className="object-contain"
                    />
                  </div>
                  <p className="text-xs tracking-[0.18em] uppercase text-walnut">
                    {exp.label}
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

          <ExperiencesEnquiryBar />
        </div>
      </section>

      <WildlifeSection />
    </>
  );
}
