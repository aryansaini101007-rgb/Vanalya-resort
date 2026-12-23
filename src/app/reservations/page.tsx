import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { buildPageMetadata } from "@/lib/seo";
import { ReservationInlineHost } from "@/components/reservation/ReservationInlineHost";

export const metadata: Metadata = buildPageMetadata({
  path: "/reservations",
  title: "Reservations | Vanalya Farm Stay",
  description:
    "Request availability at Vanalya Farm Stay near Rajaji National Park. Share dates, guest count and stay preferences with our reservations team on WhatsApp.",
  imagePath: "/assets/images/resort/vanalya-cottage-exterior-side.webp",
  imageAlt: "Side view of the 1BHK villas at Vanalya Farm Stay",
});

export default function ReservationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reservations"
        title="Request your stay at Vanalya."
        subtitle="Select your preferred dates and share your details to prepare your enquiry directly on WhatsApp."
      />

      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="py-16 text-center text-sm text-earth">
                Loading reservation calendar...
              </div>
            }
          >
            <ReservationInlineHost />
          </Suspense>
        </div>
      </section>
    </>
  );
}
