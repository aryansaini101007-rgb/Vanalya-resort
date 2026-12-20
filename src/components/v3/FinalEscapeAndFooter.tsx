import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { locationDetails, mediaAssets } from "@/config/content";

export function FinalEscapeAndFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#FAF6E7] text-[#10110E] overflow-hidden pt-20 lg:pt-28">
      {/* Upper Centered Booking CTA */}
      <div className="relative z-20 mx-auto max-w-4xl px-6 lg:px-10 text-center space-y-6 pb-16 lg:pb-24">
        <p className="text-xs tracking-[0.22em] uppercase text-[#53563B] font-medium">
          {siteConfig.brand.locationShort}
        </p>
        <h2 className="font-serif text-[clamp(2.5rem,5.2vw,4.25rem)] font-normal tracking-tight leading-[1.06] text-[#10110E]">
          Your next escape begins here.
        </h2>
        <p className="text-sm sm:text-base text-[#53563B] max-w-lg mx-auto leading-relaxed">
          Share your preferred dates and our reservations desk will prepare a
          tailored forest stay for your visit.
        </p>
        <div className="pt-2">
          <Link
            href="/reservations"
            className="group inline-flex items-center gap-3 rounded-full bg-[#10110E] text-[#FAF6E7] pl-7 pr-2.5 py-2.5 text-sm font-medium tracking-wide hover:bg-[#53563B] transition-colors"
          >
            <span>Book Your Stay</span>
            <span className="w-8 h-8 rounded-full bg-[#CEED59] text-[#10110E] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>

      {/* Integrated Navigation & Contact Strip */}
      <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="border-t border-[#10110E]/15 py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Official Vanalya Logo & Brand */}
          <div className="md:col-span-4 flex items-center gap-4">
            <div className="w-14 h-14 overflow-hidden border border-[#10110E]/15 shrink-0 bg-[#192B20]">
              <Image
                src={siteConfig.brand.logoPath}
                alt="Vanalya Resort official emblem"
                width={56}
                height={56}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-serif text-2xl text-[#10110E] leading-none">
                Vanalya
              </p>
              <p className="text-xs text-[#53563B] mt-1">
                {siteConfig.brand.locationShort}
              </p>
            </div>
          </div>

          {/* Center Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#242820]"
          >
            <Link href="/" className="hover:text-[#53563B] transition-colors">
              Home
            </Link>
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#53563B] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/reservations"
              className="font-medium underline underline-offset-4 hover:text-[#53563B] transition-colors"
            >
              Reservations
            </Link>
          </nav>

          {/* Right Contact & Directions */}
          <div className="md:col-span-3 md:text-right space-y-1 text-xs text-[#53563B]">
            <p>{siteConfig.contact.email}</p>
            <p>{siteConfig.contact.phoneDisplay}</p>
            <a
              href={locationDetails.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[#10110E] underline underline-offset-4 hover:text-[#53563B]"
            >
              Get Directions
            </a>
          </div>
        </div>

        {/* Legal & Copyright Strip */}
        <div className="border-t border-[#10110E]/10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#53563B]">
          <p>
            © {year} {siteConfig.brand.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-[#10110E] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#10110E] transition-colors"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Panoramic Forest Landscape with Taller Edge-to-Edge VANALYA Wordmark */}
      <div className="relative h-64 sm:h-80 lg:h-[360px] w-full mt-4 overflow-hidden flex items-end justify-center">
        <Image
          src={mediaAssets.hero.src}
          alt="Vanalya forest sanctuary landscape in Uttarakhand"
          fill
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#FAF6E7] via-[#FAF6E7]/55 to-[#10110E]/35"
        />
        <p
          aria-hidden="true"
          className="relative z-10 w-full text-center font-sans font-bold uppercase tracking-[0.03em] text-[20vw] sm:text-[19.5vw] lg:text-[18.5vw] leading-[0.8] scale-y-125 origin-bottom text-[#FAF6E7]/35 select-none pointer-events-none whitespace-nowrap"
        >
          VANALYA
        </p>
      </div>
    </footer>
  );
}
