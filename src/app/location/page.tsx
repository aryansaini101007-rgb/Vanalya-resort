import type { Metadata } from "next";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { ReservationTrigger } from "@/components/reservation/ReservationTrigger";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildDirectionsWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = buildPageMetadata({
  path: "/location",
  title: "How to Reach Vanalya Farm Stay | Rajaji National Park",
  description:
    "Find Vanalya Farm Stay in Village Bukandi near Rajaji National Park, Rishikesh. Get directions, travel options and forest arrival assistance.",
  imagePath: "/assets/images/resort/vanalya-shiwalik-hills-daylight.webp",
  imageAlt: "Forested Shiwalik hills in daylight near Vanalya Farm Stay",
});

const travelCards = [
  {
    label: "BY AIR",
    detail:
      "Fly to Jolly Grant Airport, Dehradun. Share your flight details with us for onward travel options.",
  },
  {
    label: "BY RAIL",
    detail:
      "Travel to Haridwar or Rishikesh by train. Let us know your station and arrival time so we can guide you.",
  },
  {
    label: "BY ROAD",
    detail:
      "Driving from Delhi NCR, Dehradun, Haridwar or Rishikesh? Ask our team for the recommended route to Vanalya.",
  },
];

export default function LocationPage() {
  return (
    <>
      <PageHeader
        eyebrow="LOCATION & ARRIVAL"
        title="How to Reach Vanalya Farm Stay"
        subtitle="Set in Village Bukandi, in the Rajaji National Park region, Vanalya feels a world away. Let us help you plan a beautiful journey into the forest."
      />

      <section className="py-16 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column on desktop / FIRST on mobile */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div className="space-y-4">
                <p className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-timber-dark">
                  <MapPin className="w-4 h-4 text-forest" strokeWidth={1.5} aria-hidden="true" />
                  <span>PROPERTY ADDRESS</span>
                </p>
                <address className="not-italic select-text font-serif text-2xl sm:text-3xl text-charcoal leading-snug space-y-0.5">
                  <p>Vanalya Farm Stay</p>
                  <p>Village Bukandi, near Vindhya Wasini Temple</p>
                  <p>Rishikesh, Uttarakhand - 246121, India</p>
                </address>
                <p className="pt-2 text-sm text-earth leading-relaxed">
                  Our team will share the exact Google Maps location and
                  recommended route before your visit.
                </p>
              </div>

              <div className="pt-6 space-y-3 border-t border-charcoal/10 text-sm">
                <p className="text-xs tracking-[0.16em] uppercase text-earth">
                  ARRIVAL ASSISTANCE
                </p>
                <div>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2 text-charcoal font-medium underline-offset-4 hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5 text-forest" strokeWidth={1.5} aria-hidden="true" />
                    <span>+91 84499 99991</span>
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
                  <span>Get Directions on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <ReservationTrigger
                  className="inline-flex items-center justify-center rounded-full border border-charcoal/25 text-charcoal px-6 py-3.5 text-sm font-medium hover:bg-beige transition-colors"
                >
                  Book Your Escape
                </ReservationTrigger>
              </div>
            </Reveal>
          </div>

          {/* Right column on desktop / BELOW address & WhatsApp on mobile */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal delayMs={80}>
              <div className="bg-beige/50 border border-charcoal/10 divide-y divide-charcoal/10">
                {travelCards.map((note) => (
                  <div key={note.label} className="p-7 sm:p-8 space-y-2">
                    <h2 className="text-xs tracking-[0.18em] uppercase text-timber-dark">
                      {note.label}
                    </h2>
                    <p className="text-base text-charcoal leading-relaxed">
                      {note.detail}
                    </p>
                  </div>
                ))}

                {/* Prominent fourth card directly below BY ROAD */}
                <div className="p-7 sm:p-8 space-y-2 bg-parchment/90 border-l-4 border-forest">
                  <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-forest">
                    THE FINAL STRETCH
                  </h2>
                  <p className="text-base text-charcoal leading-relaxed">
                    The last part of your journey includes off-road terrain.
                    Contact us before travelling for road conditions, suitable
                    vehicles and pickup options. Plan to arrive in daylight.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
