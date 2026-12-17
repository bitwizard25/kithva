import { Hero, HowItWorksSection, MissionSection, TrustSection, CorridorsSection } from "./landing-sections";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { WaitlistSection } from "./waitlist-section";

export function KithvaSite() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <MissionSection />
        <HowItWorksSection />
        <TrustSection />
        <CorridorsSection />
        <WaitlistSection />
      </main>
      <SiteFooter />
    </>
  );
}
