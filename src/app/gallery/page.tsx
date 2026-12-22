import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GalleryGrid } from "@/components/GalleryGrid";
import { galleryPageItems } from "@/config/galleryData";

export const metadata: Metadata = {
  title: {
    absolute: "Vanalya Farm Stay Photo Gallery | Rajaji National Park",
  },
  description:
    "Explore Vanalya Farm Stay in pictures: private waterfall, forest villas and suites, pool, scenic grounds and dining near Rajaji National Park.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="PHOTO GALLERY · RAJAJI NATIONAL PARK"
        title="A Glimpse of Life at Vanalya"
        subtitle="Take a closer look at our private waterfall, forest stays, poolside views and dining in nature."
      />

      <section className="pt-8 pb-16 lg:pt-12 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <GalleryGrid items={galleryPageItems} showFilters />
        </div>
      </section>
    </>
  );
}
