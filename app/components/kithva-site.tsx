import { Hero, HowItWorksSection, MissionSection, TrustSection, CorridorsSection } from "./landing-sections";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { GoogleFormNotice } from "./google-form-notice";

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
        <GoogleFormNotice />
      </main>
      <SiteFooter />
    </>
  );
}
