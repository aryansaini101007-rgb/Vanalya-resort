import type { Metadata } from "next";
import { AboutJournalClient } from "@/components/about/AboutJournalClient";

export const metadata: Metadata = {
  title: {
    absolute: "About Vanalya Farm Stay | Luxury Forest Retreat near Rajaji",
  },
  description:
    "Discover Vanalya Farm Stay near Rajaji National Park and Rishikesh. Enjoy a private waterfall, pool, forest views, warm hospitality and time for yourself.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Vanalya Farm Stay | Luxury Forest Retreat near Rajaji",
    description:
      "Discover Vanalya Farm Stay near Rajaji National Park and Rishikesh. Enjoy a private waterfall, pool, forest views, warm hospitality and time for yourself.",
    images: [
      {
        url: "/assets/images/resort/vanalya-resort-dusk-clearing-aerial.webp",
        width: 1920,
        height: 1440,
        alt: "Aerial dusk view of Vanalya Farm Stay glowing inside a forested clearing",
      },
    ],
  },
};

export default function AboutPage() {
  return <AboutJournalClient />;
}
