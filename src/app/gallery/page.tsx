import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GalleryGrid } from "@/components/GalleryGrid";
import { buildPageMetadata } from "@/lib/seo";
import { galleryPageItems } from "@/config/galleryData";

export const metadata: Metadata = buildPageMetadata({
  path: "/gallery",
  title: "Vanalya Farm Stay Photo Gallery | Rajaji National Park",
  description:
    "Explore Vanalya Farm Stay in pictures: seasonal waterfall access, forest accommodation, pool, scenic grounds and dining near Rajaji National Park.",
  imagePath: "/assets/images/resort/vanalya-pool-misty-hills-view.webp",
  imageAlt: "Outdoor pool overlooking forested hills at Vanalya Farm Stay",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="PHOTO GALLERY · RAJAJI NATIONAL PARK"
        title="A Glimpse of Life at Vanalya"
        subtitle="Take a closer look at our seasonal waterfall access, forest stays, poolside views and dining in nature."
      />

      <section className="pt-8 pb-16 lg:pt-12 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <GalleryGrid items={galleryPageItems} showFilters />
        </div>
      </section>
    </>
  );
}
