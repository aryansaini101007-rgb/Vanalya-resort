/**
 * Central site configuration for Vanalya Resort (V2 — The Living Botanical Atlas).
 */

export const siteConfig = {
  brand: {
    name: "Vanalya",
    fullName: "Vanalya Resort",
    tagline: "Find your place in the forest.",
    subTagline: "A private forest retreat in Uttarakhand.",
    locationShort: "Rajaji National Park, Uttarakhand",
    locationFull: "Bordering Rajaji National Park, Uttarakhand, India",
    logoPath: "/assets/brand/vanalya-logo.jpg",
  },
  deployment: {
    isIndexable: process.env.NEXT_PUBLIC_INDEXABLE === "true",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://vanalya-resort-aryan-saini101007.vercel.app",
  },
  contact: {
    isDemoMode: !process.env.NEXT_PUBLIC_WHATSAPP_NUMBER && !process.env.NEXT_PUBLIC_BOOKING_EMAIL,
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919800000000",
    email: process.env.NEXT_PUBLIC_BOOKING_EMAIL || "reservations@vanalya.example",
    phoneDisplay: "+91 98000 00000",
    hours: "Daily, 08:00 – 20:00 IST",
  },
  navigation: [
    { label: "About", href: "/about" },
    { label: "Stay", href: "/accommodation" },
    { label: "Experiences", href: "/experiences" },
    { label: "Gallery", href: "/gallery" },
    { label: "Location", href: "/location" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
