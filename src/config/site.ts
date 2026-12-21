/**
 * Single source of truth for Vanalya Resort business & contact information.
 * Only owner-confirmed information is published. Unavailable fields (such as
 * official email or Google Maps coordinates) are intentionally omitted until confirmed.
 */

const rawWhatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918449999991";
const cleanWhatsappNumber = rawWhatsappNumber.replace(/\D/g, "");
const phoneDisplay = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+91 84499 99991";
const alternateDigits = (
  process.env.NEXT_PUBLIC_ALTERNATE_PHONE || "919837288865"
).replace(/\D/g, "");
const alternatePhoneDisplay =
  process.env.NEXT_PUBLIC_ALTERNATE_PHONE_DISPLAY || "+91 98372 88865";
const liveEmail = process.env.NEXT_PUBLIC_BOOKING_EMAIL?.trim() || "";

export const siteConfig = {
  brand: {
    name: "Vanalya",
    fullName: "Vanalya Resort",
    tagline: "Find your place in the forest.",
    subTagline: "A private forest retreat in Uttarakhand.",
    locationShort: "Rajaji National Park, Rishikesh",
    locationFull:
      "1.5 km from Vindhya Wasini Temple, Village Bukandi, Rajaji National Park, Rishikesh, Uttarakhand – 246121, India",
    logoPath: "/assets/brand/vanalya-logo.jpg",
    logoDarkTransparent: "/assets/brand/vanalya-logo-dark.png",
    logoLightTransparent: "/assets/brand/vanalya-logo-light.png",
  },
  address: {
    landmark: "1.5 km from Vindhya Wasini Temple",
    village: "Village Bukandi",
    locality: "Rajaji National Park",
    city: "Rishikesh",
    region: "Uttarakhand",
    postalCode: "246121",
    country: "India",
    countryCode: "IN",
    shortLines: [
      "Village Bukandi, Rishikesh",
      "Uttarakhand – 246121, India",
    ],
    fullLines: [
      "1.5 km from Vindhya Wasini Temple",
      "Village Bukandi",
      "Rajaji National Park",
      "Rishikesh, Uttarakhand – 246121",
      "India",
    ],
  },
  timings: {
    checkInDisplay: "12:00 PM (Noon)",
    checkOutDisplay: "12:00 PM (Noon)",
    checkInIso: "12:00",
    checkOutIso: "12:00",
    note: "For early check-in, late check-out or special arrival requirements, please contact our team in advance.",
  },
  deployment: {
    isIndexable: process.env.NEXT_PUBLIC_INDEXABLE === "true",
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://vanalya-resort-aryan-saini101007.vercel.app",
  },
  contact: {
    hasLiveEmail: Boolean(liveEmail),
    whatsappNumber: cleanWhatsappNumber,
    whatsappBaseUrl: `https://wa.me/${cleanWhatsappNumber}`,
    phoneDisplay,
    phoneHref: `tel:+${cleanWhatsappNumber}`,
    alternatePhoneDisplay,
    alternatePhoneHref: `tel:+${alternateDigits}`,
    email: liveEmail,
    emailHref: liveEmail ? `mailto:${liveEmail}` : "",
    social: [] as Array<{ label: string; href: string }>,
  },
  legal: {
    lastUpdated: "21 December 2026",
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
