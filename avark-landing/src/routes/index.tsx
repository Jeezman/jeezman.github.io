import { createFileRoute } from "@tanstack/react-router";
import {
  FAQ,
  Features,
  FinalCta,
  Hero,
  HowItWorks,
  Security,
  SiteLayout,
  TaglineReveal,
} from "../components";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <SiteLayout>
      <Hero />
      <Features />
      <TaglineReveal />
      <HowItWorks />
      <Security />
      <FAQ />
      <FinalCta />
    </SiteLayout>
  );
}
