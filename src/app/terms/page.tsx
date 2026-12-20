import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Vanalya Resort stay enquiries and website use.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="Draft V1 placeholder terms governing website use and reservation enquiries."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10 space-y-8 text-sm text-earth leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-charcoal">
              1. Draft Preview Notice
            </h2>
            <p>
              This website is a Draft V1 presentation build for Vanalya Resort.
              Architectural visualizations, villa dimensions, and experience
              descriptions are illustrative and subject to final confirmation
              prior to commercial launch.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-charcoal">
              2. Reservation Enquiries
            </h2>
            <p>
              Submitting an enquiry through this website does not constitute a
              confirmed booking. Live bookings are confirmed only upon written
              confirmation from the Vanalya reservations desk.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-charcoal">
              3. Intellectual Property
            </h2>
            <p>
              The Vanalya name, crest, and original editorial content belong to
              Vanalya Resort.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
