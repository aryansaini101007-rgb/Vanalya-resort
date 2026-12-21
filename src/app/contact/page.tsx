import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ReservationTrigger } from "@/components/reservation/ReservationTrigger";
import { siteConfig } from "@/config/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Vanalya Resort in Village Bukandi, Rajaji National Park, Rishikesh, Uttarakhand for reservations, directions, and arrival assistance.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Speak with the Vanalya desk."
        subtitle="For stay enquiries, directions to Village Bukandi, or arrival assistance, reach Vanalya Resort directly through the channels below."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 bg-beige/50 border border-charcoal/10 divide-y divide-charcoal/10">
            <div className="p-8 flex items-start gap-5">
              <Phone className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div className="space-y-2.5">
                <h2 className="text-xs tracking-[0.16em] uppercase text-earth">
                  Telephone & WhatsApp
                </h2>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="text-base text-charcoal font-medium underline-offset-4 hover:underline"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <span className="text-xs text-earth">Primary · WhatsApp</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href={siteConfig.contact.alternatePhoneHref}
                      className="text-base text-charcoal font-medium underline-offset-4 hover:underline"
                    >
                      {siteConfig.contact.alternatePhoneDisplay}
                    </a>
                    <span className="text-xs text-earth">Alternate</span>
                  </div>
                </div>
                <div className="pt-1">
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-forest text-ivory px-5 py-2.5 text-xs font-medium hover:bg-forest-deep transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="p-8 flex items-start gap-5">
              <MapPin className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div className="space-y-1.5">
                <h2 className="text-xs tracking-[0.16em] uppercase text-earth">
                  Property Address
                </h2>
                <address className="not-italic text-base text-charcoal font-medium leading-relaxed">
                  {siteConfig.brand.fullName}
                  <br />
                  {siteConfig.address.fullLines.join(", ")}
                </address>
                <div className="pt-1">
                  <Link
                    href="/location"
                    className="text-xs text-forest font-medium underline underline-offset-4 hover:text-forest-deep"
                  >
                    View Location & Directions
                  </Link>
                </div>
              </div>
            </div>

            <div className="p-8 flex items-start gap-5">
              <Clock className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div className="space-y-2">
                <h2 className="text-xs tracking-[0.16em] uppercase text-earth">
                  Check-In & Check-Out
                </h2>
                <div className="flex flex-wrap gap-x-10 gap-y-2 text-sm text-charcoal">
                  <p>
                    <span className="text-earth">Check-in:</span>{" "}
                    <strong className="font-medium">{siteConfig.timings.checkInDisplay}</strong>
                  </p>
                  <p>
                    <span className="text-earth">Check-out:</span>{" "}
                    <strong className="font-medium">{siteConfig.timings.checkOutDisplay}</strong>
                  </p>
                </div>
                <p className="text-xs text-earth leading-relaxed max-w-md">
                  {siteConfig.timings.note}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-forest text-ivory p-8 lg:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="text-xs tracking-[0.18em] uppercase text-ivory/70">
                Stay Enquiries
              </p>
              <h2 className="font-serif text-3xl font-normal leading-snug">
                Looking to check dates for an upcoming visit?
              </h2>
              <p className="text-sm text-ivory/80 leading-relaxed">
                Use our reservation enquiry form to share your travel dates,
                party size, and any preferences.
              </p>
            </div>
            <ReservationTrigger
              className="inline-flex items-center justify-center rounded-full bg-ivory text-forest px-6 py-3.5 text-sm font-medium hover:bg-beige transition-colors self-start"
            >
              Book Your Stay
            </ReservationTrigger>
          </div>
        </div>
      </section>
    </>
  );
}
