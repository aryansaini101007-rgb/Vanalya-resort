import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { HeroVideoSection } from "@/components/HeroVideoSection";
import { VanalyaStayCarousel } from "@/components/redesign/VanalyaStayCarousel";
import { DiscoverVanalyaSection } from "@/components/v3/DiscoverVanalyaSection";
import { PlanForestEscapeSection } from "@/components/v3/PlanForestEscapeSection";
import { ExperiencesInWildSection } from "@/components/v3/ExperiencesInWildSection";
import { ImmersiveForestSection } from "@/components/v3/ImmersiveForestSection";
import { GuestStoriesSection } from "@/components/v3/GuestStoriesSection";

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: "Vanalya Farm Stay | Luxury Resort near Rajaji National Park",
  description:
    "Escape to Vanalya Farm Stay near Rajaji National Park and Rishikesh. Enjoy premium forest accommodation, a pool, forest views and seasonal waterfall access.",
  imagePath: "/assets/images/resort/vanalya-resort-aerial-hills.webp",
  imageAlt: "Aerial view of Vanalya Farm Stay nestled in the green forest foothills",
});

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
