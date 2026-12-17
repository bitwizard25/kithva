import { useState } from "react";
import { Hero, HowItWorksSection, MissionSection, TrustSection, CorridorsSection } from "./landing-sections";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { WaitlistSection } from "./waitlist-section";

export type HeroDepartureCity = "Hyderabad" | "Bengaluru";

export function KithvaSite() {
  const [selectedCity, setSelectedCity] = useState<string>("Hyderabad");
  const [selectedInterest, setSelectedInterest] = useState<string>("Mixed Cohort");

  return (
    <>
      <SiteHeader />
      <main>
        <Hero
          selectedCity={selectedCity === "Bengaluru" ? "Bengaluru" : "Hyderabad"}
          selectedInterest={selectedInterest}
          onCityChange={setSelectedCity}
          onInterestChange={setSelectedInterest}
        />
        <MissionSection />
        <HowItWorksSection />
        <TrustSection />
        <CorridorsSection
          selectedCity={selectedCity === "Bengaluru" ? "Bengaluru" : "Hyderabad"}
          onCityChange={setSelectedCity}
        />
        <WaitlistSection
          selectedCity={selectedCity}
          selectedInterest={selectedInterest}
          onCityChange={setSelectedCity}
          onInterestChange={setSelectedInterest}
        />
      </main>
      <SiteFooter />
    </>
  );
}
