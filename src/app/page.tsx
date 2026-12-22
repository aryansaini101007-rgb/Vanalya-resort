import type { Metadata } from "next";
import { HeroVideoSection } from "@/components/HeroVideoSection";
import { VanalyaStayCarousel } from "@/components/redesign/VanalyaStayCarousel";
import { DiscoverVanalyaSection } from "@/components/v3/DiscoverVanalyaSection";
import { PlanForestEscapeSection } from "@/components/v3/PlanForestEscapeSection";
import { ExperiencesInWildSection } from "@/components/v3/ExperiencesInWildSection";
import { ImmersiveForestSection } from "@/components/v3/ImmersiveForestSection";
import { GuestStoriesSection } from "@/components/v3/GuestStoriesSection";

export const metadata: Metadata = {
  title: {
    absolute: "Vanalya Resort | Luxury Resort near Rajaji National Park",
  },
  description:
    "Explore Vanalya Resort near Rajaji National Park, Rishikesh. Stay in one of two premium 1BHK villas with forest views, a pool and seasonal waterfall access.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Vanalya Resort | Luxury Resort near Rajaji National Park",
    description:
      "Explore Vanalya Resort near Rajaji National Park, Rishikesh. Stay in one of two premium 1BHK villas with forest views, a pool and seasonal waterfall access.",
    images: [
      {
        url: "/assets/images/resort/vanalya-resort-aerial-hills.webp",
        width: 1920,
        height: 1440,
        alt: "Aerial view of Vanalya Resort nestled in the green forest foothills",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vanalya Resort | Luxury Resort near Rajaji National Park",
    description:
      "Explore Vanalya Resort near Rajaji National Park, Rishikesh. Stay in one of two premium 1BHK villas with forest views, a pool and seasonal waterfall access.",
    images: ["/assets/images/resort/vanalya-resort-aerial-hills.webp"],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroVideoSection />
      <VanalyaStayCarousel />
      <DiscoverVanalyaSection />
      <PlanForestEscapeSection />
      <ExperiencesInWildSection />
      <ImmersiveForestSection />
      <GuestStoriesSection />
    </>
  );
}
