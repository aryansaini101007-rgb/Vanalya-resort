import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { locationDetails } from "@/config/content";

export const metadata: Metadata = {
  title: "Location & Arrival",
  description:
    "How to reach Vanalya Resort near Rajaji National Park in Uttarakhand, India — Dehradun airport, rail connections, and road access.",
  alternates: { canonical: "/location" },
};

export default function LocationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Location & Arrival"
        title="Along the forested edge of Rajaji National Park."
        subtitle={locationDetails.settingDescription}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <h2 className="font-serif text-3xl font-normal text-charcoal">
                {locationDetails.region}
              </h2>
              <p className="mt-4 text-base text-earth leading-relaxed">
                {locationDetails.coordinatesNote}
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href={locationDetails.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3.5 text-sm font-medium hover:bg-forest-deep transition-colors"
                >
                  <span>Open Region in Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <Link
                  href="/reservations"
                  className="inline-flex items-center justify-center border border-charcoal/25 text-charcoal px-6 py-3.5 text-sm font-medium hover:bg-beige transition-colors"
                >
                  Arrange Transfers
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Reveal delayMs={80}>
              <div className="bg-beige/50 border border-charcoal/10 divide-y divide-charcoal/10">
                {locationDetails.accessNotes.map((note) => (
                  <div key={note.label} className="p-7 sm:p-8 space-y-2">
                    <h3 className="text-xs tracking-[0.18em] uppercase text-timber-dark">
                      {note.label}
                    </h3>
                    <p className="text-base text-charcoal leading-relaxed">
                      {note.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
