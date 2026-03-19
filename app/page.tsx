// ============================================================
// PAGE: Home
// Each section is a separate component — edit independently
// To add/remove/reorder sections, just move the imports below
// ============================================================

import Particles from "@/components/Particles";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import AwardShowcase from "@/components/AwardShowcase";
import HealthCrisis from "@/components/HealthCrisis";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Consultation from "@/components/Consultation";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Particles />
      <Navbar />
      <Hero />
      <Marquee />
      <AwardShowcase />
      <HealthCrisis />
      <About />
      <Services />
      <Process />
      <Testimonials />
      <Consultation />
      <CTA />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
