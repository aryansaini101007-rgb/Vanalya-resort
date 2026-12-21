import type { Metadata } from "next";
import { AboutJournalClient } from "@/components/about/AboutJournalClient";

export const metadata: Metadata = {
  title: "About Vanalya Resort",
  description:
    "Discover Vanalya Resort — a private forest retreat in Village Bukandi, Rajaji National Park, Rishikesh, Uttarakhand where luxury meets the wilderness.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Vanalya Resort — Where Luxury Meets the Wilderness",
    description:
      "A private forest retreat where mornings begin with birdsong, time moves a little slower, and nature feels close again.",
    images: [
      {
        url: "/assets/images/resort/vanalya-resort-dusk-clearing-aerial.webp",
        width: 1920,
        height: 1440,
        alt: "Aerial dusk view of Vanalya Resort glowing inside a forested clearing",
      },
    ],
  },
};

export default function AboutPage() {
  return <AboutJournalClient />;
}
