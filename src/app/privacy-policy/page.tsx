import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Vanalya Resort website and reservation enquiries.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Draft V1 placeholder policy outlining minimal data collection for stay enquiries."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10 space-y-8 text-sm text-earth leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-charcoal">
              1. Information We Collect
            </h2>
            <p>
              Vanalya Resort collects only the details you voluntarily provide
              when submitting a reservation enquiry (such as your name, email
              address, phone number, preferred dates, and guest count). No
              payment card details or user accounts are stored on this website.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-charcoal">
              2. How Information Is Used
            </h2>
            <p>
              Enquiry details are used solely to respond to your stay request and
              coordinate hospitality arrangements. In Draft V1 preview mode,
              submitted enquiries remain in your browser session and are not
              transmitted to external servers unless you choose to open the
              previewed WhatsApp or email link.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-charcoal">
              3. Cookies & Analytics
            </h2>
            <p>
              This Draft V1 build does not load third-party advertising trackers
              or invasive analytics cookies.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
