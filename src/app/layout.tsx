import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { LetterGridLoader } from "@/components/LetterGridLoader";
import { ReservationProvider } from "@/components/reservation/ReservationProvider";

const cormorant = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#19311c",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.deployment.siteUrl),
  title: {
    default: "Vanalya Farm Stay | Luxury Resort near Rajaji National Park",
    template: "%s | Vanalya Farm Stay",
  },
  description:
    "Escape to Vanalya Farm Stay near Rajaji National Park and Rishikesh. Enjoy premium forest accommodation, a pool, forest views and seasonal waterfall access.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: siteConfig.deployment.isIndexable,
    follow: siteConfig.deployment.isIndexable,
    googleBot: {
      index: siteConfig.deployment.isIndexable,
      follow: siteConfig.deployment.isIndexable,
      "max-image-preview": "large",
      "max-snippet": 160,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.brand.fullName,
    title: "Vanalya Farm Stay | Luxury Resort near Rajaji National Park",
    description:
      "Escape to Vanalya Farm Stay near Rajaji National Park and Rishikesh. Enjoy premium forest accommodation, a pool, forest views and seasonal waterfall access.",
    images: [
      {
        url: "/assets/images/resort/vanalya-resort-aerial-hills.webp",
        width: 1920,
        height: 1440,
        alt: "Aerial view of Vanalya Farm Stay nestled in the green forest foothills",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vanalya Farm Stay | Luxury Resort near Rajaji National Park",
    description:
      "Escape to Vanalya Farm Stay near Rajaji National Park and Rishikesh. Enjoy premium forest accommodation, a pool, forest views and seasonal waterfall access.",
    images: ["/assets/images/resort/vanalya-resort-aerial-hills.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lodgingSchema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: siteConfig.brand.fullName,
    description:
      "Forest retreat near Rajaji National Park in Rishikesh, Uttarakhand, India.",
    url: siteConfig.deployment.siteUrl,
    image: `${siteConfig.deployment.siteUrl}/assets/images/resort/vanalya-resort-aerial-hills.webp`,
    telephone: `+${siteConfig.contact.whatsappNumber}`,
    checkinTime: siteConfig.timings.checkInIso,
    checkoutTime: siteConfig.timings.checkOutIso,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.village,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.countryCode,
    },
    ...(siteConfig.contact.hasLiveEmail
      ? { email: siteConfig.contact.email }
      : {}),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brand.fullName,
    url: siteConfig.deployment.siteUrl,
  };

  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-ivory text-charcoal selection:bg-forest selection:text-ivory">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-forest focus:text-ivory focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        <SmoothScrollProvider>
          <ReservationProvider>
            <LetterGridLoader />
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </ReservationProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
