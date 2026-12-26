import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ReservationTrigger } from "@/components/reservation/ReservationTrigger";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildFooterWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = buildPageMetadata({
  path: "/contact",
  title: "Contact & Reservations | Vanalya Farm Stay, Rajaji",
  description:
    "Contact Vanalya Farm Stay near Rajaji National Park for room availability, tariffs, experiences, directions and arrival assistance. Call or WhatsApp.",
  imagePath: "/assets/images/resort/vanalya-stone-walkway-grounds.webp",
  imageAlt: "Stone pathway and forest grounds at Vanalya Farm Stay",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONTACT & RESERVATIONS"
        title="Contact Vanalya Farm Stay"
        subtitle="Planning a stay or a special occasion? Speak directly with our team for availability, experiences and help with your arrival."
      />

      <section className="py-16 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* 1. Reservations & WhatsApp — FIRST on mobile & top-left on desktop */}
          <div className="order-1 lg:col-span-7 lg:row-start-1 bg-beige/50 border border-charcoal/10 p-8 flex items-start gap-5">
            <Phone className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
            <div className="space-y-3">
              <h2 className="text-xs tracking-[0.16em] uppercase text-earth">
                Reservations & WhatsApp
              </h2>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-base">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-charcoal font-medium underline-offset-4 hover:underline"
                >
                  +91 84499 99991
                </a>
                <span className="text-earth">|</span>
                <span className="text-sm text-earth">Call or WhatsApp</span>
              </div>
              <div className="pt-1">
                <a
                  href={buildFooterWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-forest text-ivory px-5 py-2.5 text-xs font-medium hover:bg-forest-deep transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* 2. Stay Enquiries — SECOND on mobile & right column on desktop */}
          <div className="group relative order-2 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-3 min-h-[500px] sm:min-h-[540px] lg:min-h-[580px] overflow-hidden bg-forest text-[#FFFDF5] p-8 lg:p-10 flex flex-col justify-end">
            <Image
              src="/assets/images/family/vanalya-family-verandah-portrait.webp"
              alt="Smiling family together beneath the shaded thatched pavilion at Vanalya Farm Stay"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-[50%_18%] lg:object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0D2118]/96 via-[#0D2118]/78 via-42% to-transparent pointer-events-none"
            />
            <div className="relative z-10 space-y-4">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#E9E2CD] [text-shadow:0_1px_4px_rgba(0,0,0,0.45)]">
                STAY ENQUIRIES
              </p>
              <h2 className="font-serif text-3xl sm:text-[2.15rem] font-normal leading-snug text-[#FFFDF5] [text-shadow:0_2px_10px_rgba(0,0,0,0.45)]">
                Let’s Plan Your Escape
              </h2>
              <p className="text-sm text-[#F5F1E8] leading-relaxed max-w-sm [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]">
                Share your dates, number of adults and children, and any special
                requests. We’ll help you choose the right stay.
              </p>
              <div className="pt-2">
                <ReservationTrigger
                  className="inline-flex items-center justify-center rounded-full bg-[#F5F1E8] text-[#142D21] px-6 py-3.5 text-sm font-medium shadow-md hover:bg-[#FFFDF5] transition-colors"
                >
                  Enquire About Your Stay
                </ReservationTrigger>
              </div>
            </div>
          </div>

          {/* 3. Property Address — THIRD on mobile & middle-left on desktop */}
          <div className="order-3 lg:col-span-7 lg:row-start-2 bg-beige/50 border border-charcoal/10 p-8 flex items-start gap-5">
            <MapPin className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
            <div className="space-y-2">
              <h2 className="text-xs tracking-[0.16em] uppercase text-earth">
                Property Address
              </h2>
              <address className="not-italic select-text text-base text-charcoal font-medium leading-relaxed">
                <span className="block">Vanalya Farm Stay</span>
                <span className="block">Village Bukandi, near Vindhya Wasini Temple</span>
                <span className="block">Rishikesh, Uttarakhand - 246121, India</span>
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

          {/* 4. Check-in & Check-out — FOURTH on mobile & bottom-left on desktop */}
          <div className="order-4 lg:col-span-7 lg:row-start-3 bg-beige/50 border border-charcoal/10 p-8 flex items-start gap-5">
            <Clock className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
            <div className="space-y-2">
              <h2 className="text-xs tracking-[0.16em] uppercase text-earth">
                Check-in & Check-out
              </h2>
              <div className="flex flex-wrap gap-x-10 gap-y-2 text-sm text-charcoal">
                <p>
                  <span className="text-earth">Check-in:</span>{" "}
                  <strong className="font-medium">12:00 PM (Noon)</strong>
                </p>
                <p>
                  <span className="text-earth">Check-out:</span>{" "}
                  <strong className="font-medium">12:00 PM (Noon)</strong>
                </p>
              </div>
              <p className="text-xs text-earth leading-relaxed max-w-md">
                Early check-in, late check-out or special arrival needs? Speak
                to our team in advance. Subject to availability.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
