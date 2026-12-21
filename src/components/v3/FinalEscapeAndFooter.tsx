import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildFooterWhatsAppUrl } from "@/lib/whatsapp";
import { ClosingEscapeCta } from "@/components/ClosingEscapeCta";
import { BackToTopButton } from "@/components/BackToTopButton";
import { ReservationTrigger } from "@/components/reservation/ReservationTrigger";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Stay", href: "/accommodation" },
  { label: "Experiences", href: "/experiences" },
];

const visitLinks = [
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
  { label: "Reservations", href: "/reservations" },
  { label: "Contact", href: "/contact" },
];

export function FinalEscapeAndFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0E2417] text-[#FAF7EB] overflow-hidden">
      {/* Shared Cinematic Closing CTA */}
      <ClosingEscapeCta />

      {/* Entire Footer: Seamless Green Gradient Background (no background image) */}
      <div className="relative bg-[linear-gradient(180deg,#264830_0%,#1C3B26_38%,#142F1E_72%,#0C1F14_100%)] pt-14 lg:pt-20">
        {/* 4-Column Navigation & Contact Grid */}
        <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-9 lg:gap-0 pb-10 lg:pb-12">
            {/* Column 1 — Official Transparent Light Logo & Address */}
            <div className="col-span-2 lg:col-span-4 lg:pr-10 flex flex-col items-start">
              <Link
                href="/"
                aria-label="Vanalya Resort home"
                className="inline-block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9B58A]"
              >
                <Image
                  src={siteConfig.brand.logoLightTransparent}
                  alt="Vanalya Resort official emblem"
                  width={180}
                  height={92}
                  className="h-20 w-auto object-contain"
                />
              </Link>

              <address className="not-italic mt-4 text-[13px] leading-relaxed text-[#FAF7EB]/80">
                {siteConfig.address.shortLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>

              {/* Subtle Champagne-Gold Botanical Divider */}
              <div
                aria-hidden="true"
                className="mt-5 flex items-center gap-2.5 w-32"
              >
                <span className="h-px flex-1 bg-[#C9B58A]/55" />
                <span className="w-1.5 h-1.5 rotate-45 border border-[#C9B58A]/80" />
                <span className="h-px flex-1 bg-[#C9B58A]/55" />
              </div>
            </div>

            {/* Column 2 — Explore */}
            <div className="col-span-1 lg:col-span-2 lg:px-8 lg:border-l lg:border-[#FAF7EB]/15">
              <h2 className="font-serif text-lg font-bold text-[#FAF7EB] mb-4">
                Explore
              </h2>
              <ul className="space-y-2.5 text-sm text-[#FAF7EB]/80">
                {exploreLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block hover:text-[#C9B58A] underline-offset-4 hover:underline transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 — Plan Your Visit */}
            <div className="col-span-1 lg:col-span-3 lg:px-8 lg:border-l lg:border-[#FAF7EB]/15">
              <h2 className="font-serif text-lg font-bold text-[#FAF7EB] mb-4">
                Plan your visit
              </h2>
              <ul className="space-y-2.5 text-sm text-[#FAF7EB]/80">
                {visitLinks.map((item) => (
                  <li key={item.href}>
                    {item.href === "/reservations" ? (
                      <ReservationTrigger className="inline-block hover:text-[#C9B58A] underline-offset-4 hover:underline transition-colors">
                        {item.label}
                      </ReservationTrigger>
                    ) : (
                      <Link
                        href={item.href}
                        className="inline-block hover:text-[#C9B58A] underline-offset-4 hover:underline transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 — Get in Touch */}
            <div className="col-span-2 lg:col-span-3 lg:pl-8 lg:border-l lg:border-[#FAF7EB]/15 space-y-4">
              <h2 className="font-serif text-lg font-bold text-[#FAF7EB]">
                Get in touch
              </h2>

              <div className="space-y-2 text-sm">
                <p>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2 text-[#FAF7EB] font-medium hover:text-[#C9B58A] underline-offset-4 hover:underline transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C9B58A]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </a>
                </p>
                <p>
                  <a
                    href={siteConfig.contact.alternatePhoneHref}
                    className="inline-flex items-center gap-2 text-[#FAF7EB]/80 hover:text-[#C9B58A] underline-offset-4 hover:underline transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C9B58A]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{siteConfig.contact.alternatePhoneDisplay}</span>
                  </a>
                </p>
              </div>

              <div className="pt-1">
                <a
                  href={buildFooterWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#FAF7EB] text-[#18351F] px-5 py-2.5 text-xs font-semibold tracking-wide hover:bg-white hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_20px_rgba(0,0,0,0.22)]"
                >
                  <MessageCircle className="w-4 h-4 text-[#18351F] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.6} aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <div className="pt-1">
                <Link
                  href="/location"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#C9B58A] underline underline-offset-4 hover:text-[#FAF7EB] transition-colors"
                >
                  <span>View Location</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright & Legal Bar — ABOVE the bottom VANALYA wordmark */}
        <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="border-t border-[#FAF7EB]/15 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7EB]/80">
            <p className="text-center sm:text-left">
              © {year} {siteConfig.brand.fullName}. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/privacy-policy"
                className="text-[#FAF7EB]/90 hover:text-[#C9B58A] underline-offset-4 hover:underline transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-[#FAF7EB]/90 hover:text-[#C9B58A] underline-offset-4 hover:underline transition-colors"
              >
                Terms & Conditions
              </Link>
              <BackToTopButton variant="dark" />
            </div>
          </div>
        </div>

        {/* Very Bottom: Bold VANALYA Wordmark over the Green Gradient */}
        <div className="relative w-full pt-4 sm:pt-6 pb-1 overflow-hidden flex items-end justify-center">
          <p
            aria-hidden="true"
            className="pointer-events-none select-none w-full text-center font-sans font-bold uppercase tracking-[0.04em] text-[clamp(3.6rem,18vw,17.5rem)] leading-[0.8] text-[#FAF7EB]/[0.14] px-2 whitespace-nowrap"
          >
            VANALYA
          </p>
        </div>
      </div>
    </footer>
  );
}
