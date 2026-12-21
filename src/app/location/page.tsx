import type { Metadata } from "next";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { ReservationTrigger } from "@/components/reservation/ReservationTrigger";
import { locationDetails } from "@/config/content";
import { siteConfig } from "@/config/site";
import { buildDirectionsWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Location & Arrival",
  description:
    "Find Vanalya Resort in Village Bukandi, 1.5 km from Vindhya Wasini Temple, Rajaji National Park, Rishikesh, Uttarakhand – 246121, India.",
  alternates: { canonical: "/location" },
};

export default function LocationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Location & Arrival"
        title="Find Your Way to Vanalya"
        subtitle="Surrounded by the natural beauty of Uttarakhand, Vanalya Resort is located in Village Bukandi, approximately 1.5 km from Vindhya Wasini Temple in the Rajaji National Park area of Rishikesh."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div className="space-y-4">
                <p className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-timber-dark">
                  <MapPin className="w-4 h-4 text-forest" strokeWidth={1.5} aria-hidden="true" />
                  <span>Property Address</span>
                </p>
                <address className="not-italic font-serif text-2xl sm:text-3xl text-charcoal leading-snug space-y-0.5">
                  <p>{siteConfig.brand.fullName}</p>
                  {siteConfig.address.fullLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>
                <p className="pt-2 text-sm text-earth leading-relaxed">
                  {locationDetails.coordinatesNote}
                </p>
              </div>

              <div className="pt-6 space-y-3 border-t border-charcoal/10 text-sm">
                <p className="text-xs tracking-[0.16em] uppercase text-earth">
                  Arrival Assistance
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2 text-charcoal font-medium underline-offset-4 hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5 text-forest" strokeWidth={1.5} aria-hidden="true" />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={siteConfig.contact.alternatePhoneHref}
                    className="inline-flex items-center gap-2 text-charcoal font-medium underline-offset-4 hover:underline"
                  >
                    <span>{siteConfig.contact.alternatePhoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="pt-6 flex flex-wrap gap-4">
                <a
                  href={buildDirectionsWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-forest text-ivory px-6 py-3.5 text-sm font-medium hover:bg-forest-deep transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Request Directions on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <ReservationTrigger
                  className="inline-flex items-center justify-center rounded-full border border-charcoal/25 text-charcoal px-6 py-3.5 text-sm font-medium hover:bg-beige transition-colors"
                >
                  Plan Your Stay
                </ReservationTrigger>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Reveal delayMs={80}>
              <div className="bg-beige/50 border border-charcoal/10 divide-y divide-charcoal/10">
                {locationDetails.accessNotes.map((note) => (
                  <div key={note.label} className="p-7 sm:p-8 space-y-2">
                    <h2 className="text-xs tracking-[0.18em] uppercase text-timber-dark">
                      {note.label}
                    </h2>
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
