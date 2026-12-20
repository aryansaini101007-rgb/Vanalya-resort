import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ReservationForm } from "@/components/ReservationForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Request a stay at Vanalya Resort in Rajaji National Park, Uttarakhand. Submit your preferred dates and party details.",
  alternates: { canonical: "/reservations" },
};

export default function ReservationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reservations"
        title="Request your stay at Vanalya."
        subtitle="Share your preferred dates and guest details. Our reservations desk responds personally with availability and tailored stay arrangements."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="py-12 text-sm text-earth">Loading reservation form...</div>}>
              <ReservationForm />
            </Suspense>
          </div>

          <aside className="lg:col-span-5 space-y-8 bg-beige/60 border border-charcoal/10 p-8 lg:p-10">
            <div className="space-y-3">
              <p className="text-xs tracking-[0.18em] uppercase text-timber-dark">
                Concierge Notes
              </p>
              <h2 className="font-serif text-2xl text-charcoal">
                How enquiries work
              </h2>
              <p className="text-sm text-earth leading-relaxed">
                Vanalya hosts a limited number of private villas to preserve
                tranquility. Enquiries are handled directly by our hospitality
                desk rather than automated booking engines.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-charcoal/10 text-sm">
              <div>
                <p className="text-xs text-earth">Reservations Desk</p>
                <p className="text-charcoal font-medium mt-0.5">
                  {siteConfig.contact.email}
                </p>
              </div>
              <div>
                <p className="text-xs text-earth">Phone / WhatsApp</p>
                <p className="text-charcoal font-medium mt-0.5">
                  {siteConfig.contact.phoneDisplay}
                </p>
              </div>
              <div>
                <p className="text-xs text-earth">Desk Hours</p>
                <p className="text-charcoal mt-0.5">{siteConfig.contact.hours}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
