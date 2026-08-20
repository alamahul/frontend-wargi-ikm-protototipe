import { HeroSection } from "../components/HeroSection";
import { TrustBar } from "../components/TrustBar";
import { FeaturesSection } from "../components/FeaturesSection";
import { MapSection } from "../components/MapSection";
import { FeaturedIKM } from "../components/FeaturedIKM";
import { DashboardSection } from "../components/DashboardSection";
import { CTASection } from "../components/CTASection";

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <FeaturesSection />
      <MapSection />
      <FeaturedIKM />
      <DashboardSection />
      <CTASection />
    </>
  );
}
