import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GalleryGrid } from "@/components/GalleryGrid";
import { galleryItems } from "@/config/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Editorial visual journal of Vanalya Resort — architecture, sal forest surroundings, villa interiors, and twilight atmosphere.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Visual Journal"
        title="Studies in timber, stone, and forest light."
        subtitle="Select any photograph to open the full-screen viewer. Images shown in Draft V1 are illustrative architectural and atmospheric studies."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <GalleryGrid items={galleryItems} showFilters />
        </div>
      </section>
    </>
  );
}
