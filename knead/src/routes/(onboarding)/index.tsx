import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { Navigation } from "@/components/landing/Navigation";
import { Footer } from "@/components/landing/Footer";
import { Pricing } from "@/components/landing/Pricing";
import { Testimonials } from "@/components/landing/Testimonials";
import { CTA } from "@/components/landing/CTA";
import { Stats } from "@/components/landing/Stats";
import { FAQ } from "@/components/landing/FAQ";

export const Route = createFileRoute("/(onboarding)/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="bg-white">
      <Navigation />
      <Hero />
      <Features />
      <Stats />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
