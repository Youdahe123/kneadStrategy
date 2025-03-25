import { Hero } from './Hero';
import { Features } from './Features';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { Pricing } from './Pricing';
import { Testimonials } from './Testimonials';
import { CTA } from './CTA';
import { Stats } from './Stats';
import { FAQ } from './FAQ';

export default function LandingPage() {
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