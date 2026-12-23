"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { atlasIllustrations } from "@/config/content";
import { BrandMark } from "./BrandMark";
import { ReservationTrigger } from "./reservation/ReservationTrigger";

const leftNav = [
  { label: "About", href: "/about" },
  { label: "Stay", href: "/accommodation" },
  { label: "Experiences", href: "/experiences" },
];

const rightNav = [
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHeroPage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, [pathname]);

  const openMenu = () => dialogRef.current?.showModal();
  const closeMenu = () => dialogRef.current?.close();

  const useLightText = isHeroPage && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 text-[#10291F] ${
          useLightText
            ? "bg-[#F5EEDB]/82 backdrop-blur-md border-b border-[#10291F]/10"
            : "bg-[#F5EEDB]/95 backdrop-blur-md border-b border-[#10291F]/15 shadow-sm"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-20 lg:h-24 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left: Desktop Links | Mobile Hamburger */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={openMenu}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 -ml-1 transition-opacity hover:opacity-75"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <nav
              aria-label="Primary left navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {leftNav.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative py-1 text-xs font-semibold tracking-[0.14em] uppercase transition-opacity duration-300 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#10291F] after:transition-all after:duration-300 ${
                      isActive
                        ? "opacity-100 after:w-full"
                        : "opacity-90 hover:opacity-100 after:w-0 hover:after:w-full"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center: Geometrically Centred Official Vanalya Logo */}
          <div className="flex items-center justify-center">
            <BrandMark
              tone="dark"
              className="scale-105 lg:scale-110"
            />
          </div>

          {/* Right: Desktop Links + Dark Forest Pill CTA | Mobile Compact CTA */}
          <div className="flex items-center justify-end gap-6">
            <nav
              aria-label="Primary right navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {rightNav.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative py-1 text-xs font-semibold tracking-[0.14em] uppercase transition-opacity duration-300 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#10291F] after:transition-all after:duration-300 ${
                      isActive
                        ? "opacity-100 after:w-full"
                        : "opacity-90 hover:opacity-100 after:w-0 hover:after:w-full"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <ReservationTrigger
              className="inline-flex items-center justify-center rounded-full bg-[#10291F] text-[#F5EEDB] hover:bg-[#0B1C15] px-4 py-2 sm:px-5 sm:py-2.5 text-xs font-semibold tracking-wide transition-all duration-300 shrink-0 shadow-xs"
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Your Escape</span>
            </ReservationTrigger>
          </div>
        </div>
      </header>

      {/* Full-screen Botanical Forest Journal Mobile Menu */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="mobile-nav-title"
        className="m-0 h-dvh max-h-dvh w-screen max-w-none bg-[#F5EEDB] text-[#10291F] p-0 overflow-hidden"
      >
        <div className="relative flex flex-col h-full justify-between p-7 sm:p-10 paper-surface overflow-y-auto">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 w-64 h-64 opacity-25 atlas-illustration"
          >
            <Image
              src={atlasIllustrations.salBranch}
              alt=""
              fill
              sizes="256px"
              className="object-contain"
            />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between pb-6 border-b border-[#10291F]/12">
              <div className="flex items-center gap-3">
                <Image
                  src={siteConfig.brand.logoPath}
                  alt="Vanalya Farm Stay logo"
                  width={44}
                  height={44}
                  className="w-11 h-11 object-cover border border-[#10291F]/10"
                />
                <div>
                  <p id="mobile-nav-title" className="font-serif text-xl text-[#10291F]">
                    Vanalya Farm Stay
                  </p>
                  <p className="text-[11px] text-[#687454] tracking-wide">
                    {siteConfig.brand.locationShort}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#10291F]/80 hover:text-[#10291F]"
              >
                <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-4">
              <Link
                href="/"
                onClick={closeMenu}
                className="font-serif text-3xl tracking-tight text-[#10291F] hover:text-[#687454] transition-colors"
              >
                Home
              </Link>
              {siteConfig.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`font-serif text-3xl tracking-tight transition-colors ${
                    pathname === item.href
                      ? "text-[#10291F] underline underline-offset-8 decoration-1"
                      : "text-[#10291F]/80 hover:text-[#10291F]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="relative z-10 pt-8 border-t border-[#10291F]/12 space-y-4">
            <ReservationTrigger
              onBeforeOpen={closeMenu}
              className="flex w-full items-center justify-center rounded-full bg-[#10291F] text-[#F5EEDB] px-6 py-4 text-sm font-medium tracking-wide hover:bg-[#0B1C15] transition-colors"
            >
              Book Your Escape
            </ReservationTrigger>
            <p className="text-xs text-[#687454]">
              {siteConfig.brand.locationShort}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
