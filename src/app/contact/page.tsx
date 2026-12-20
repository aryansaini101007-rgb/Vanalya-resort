import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Vanalya Resort near Rajaji National Park, Uttarakhand for reservations, private gatherings, and arrival assistance.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Speak with the Vanalya desk."
        subtitle="For stay enquiries, private transfers from Dehradun, or bespoke forest gatherings, reach us through the channels below."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 bg-beige/50 border border-charcoal/10 divide-y divide-charcoal/10">
            <div className="p-8 flex items-start gap-5">
              <Phone className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="text-xs tracking-[0.16em] uppercase text-earth">
                  Telephone & WhatsApp
                </h2>
                <p className="text-base text-charcoal font-medium">
                  {siteConfig.contact.phoneDisplay}
                </p>
                <p className="text-xs text-earth">{siteConfig.contact.hours}</p>
              </div>
            </div>

            <div className="p-8 flex items-start gap-5">
              <Mail className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="text-xs tracking-[0.16em] uppercase text-earth">
                  Email
                </h2>
                <p className="text-base text-charcoal font-medium">
                  {siteConfig.contact.email}
                </p>
                <p className="text-xs text-earth">
                  Draft placeholder email — configure via environment variables before launch.
                </p>
              </div>
            </div>

            <div className="p-8 flex items-start gap-5">
              <MapPin className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="text-xs tracking-[0.16em] uppercase text-earth">
                  Location
                </h2>
                <p className="text-base text-charcoal font-medium">
                  {siteConfig.brand.locationFull}
                </p>
                <Link
                  href="/location"
                  className="inline-block text-xs text-forest underline underline-offset-4 pt-1"
                >
                  View arrival notes
                </Link>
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
            <Link
              href="/reservations"
              className="inline-flex items-center justify-center bg-ivory text-forest px-6 py-3.5 text-sm font-medium hover:bg-beige transition-colors self-start"
            >
              Go to Reservations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
