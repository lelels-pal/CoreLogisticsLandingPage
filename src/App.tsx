import { BackgroundPixelStars } from "@/components/ui/background-pixel-stars";
import { CinematicHero } from "@/components/ui/cinematic-landing-hero";
import { LandingNav } from "@/components/LandingNav";
import { ProductFilmSection } from "@/components/ProductFilmSection";
import { WhatItDoesSection } from "@/components/WhatItDoesSection";
import { StationHandoffSimulator } from "@/components/StationHandoffSimulator";
import { SpatialFeaturesShowcase } from "@/components/SpatialFeaturesShowcase";
import { CopilotSection } from "@/components/CopilotSection";
import { OnboardingSection } from "@/components/OnboardingSection";
import { FaqSection } from "@/components/FaqSection";
import { ConsultationSection } from "@/components/ConsultationSection";
import { LandingFooter } from "@/components/LandingFooter";
import { useIsDarkScheme } from "@/lib/theme";

export function App() {
  const isDark = useIsDarkScheme();

  return (
    <div id="top" className="ambient-mesh relative min-h-screen overflow-x-clip">
      {isDark ? <BackgroundPixelStars /> : null}

      <a
        href="#interactive-tour"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] cl-btn-primary px-4 py-2 text-sm"
      >
        Skip to interactive walkthrough
      </a>

      <LandingNav />

      <main>
        <CinematicHero className="z-10" />
        <div className="relative z-10">
          <ProductFilmSection />
          <WhatItDoesSection />
          <StationHandoffSimulator />
          <SpatialFeaturesShowcase />
          <CopilotSection />
          <OnboardingSection />
          <FaqSection />
          <ConsultationSection />
        </div>
      </main>

      <div className="relative z-10">
        <LandingFooter />
      </div>
    </div>
  );
}
