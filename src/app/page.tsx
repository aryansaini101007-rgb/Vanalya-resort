import { HeroVideoSection } from "@/components/HeroVideoSection";
import { VanalyaStayCarousel } from "@/components/redesign/VanalyaStayCarousel";
import { DiscoverVanalyaSection } from "@/components/v3/DiscoverVanalyaSection";
import { PlanForestEscapeSection } from "@/components/v3/PlanForestEscapeSection";
import { ExperiencesInWildSection } from "@/components/v3/ExperiencesInWildSection";
import { ImmersiveForestSection } from "@/components/v3/ImmersiveForestSection";
import { GuestStoriesSection } from "@/components/v3/GuestStoriesSection";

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
