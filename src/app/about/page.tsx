import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { AboutJournalClient } from "@/components/about/AboutJournalClient";

export const metadata: Metadata = buildPageMetadata({
  path: "/about",
  title: "About Vanalya Farm Stay | Luxury Forest Retreat near Rajaji",
  description:
    "Discover Vanalya Farm Stay near Rajaji National Park and Rishikesh. Enjoy seasonal waterfall access, a pool, forest views, warm hospitality and time for yourself.",
  imagePath: "/assets/images/resort/vanalya-resort-dusk-clearing-aerial.webp",
  imageAlt: "Aerial dusk view of Vanalya Farm Stay glowing inside a forested clearing",
});

export default function AboutPage() {
  return <AboutJournalClient />;
}
