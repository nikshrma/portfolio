// Home — Nikhil Sharma Portfolio
// Assembles all sections in order.
// All content is data-driven — no hardcoded portfolio info in components.

import { usePrintEntrances } from "@/hooks/usePrintEntrances";
import Navigation from "@/components/layout/Navigation";
import { MotionConfig } from "framer-motion";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import CurrentlyBuilding from "@/components/sections/CurrentlyBuilding";
import EngineeringNotebook from "@/components/sections/EngineeringNotebook";
import MoreProjects from "@/components/sections/MoreProjects";
import TechnicalWriting from "@/components/sections/TechnicalWriting";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const ref = usePrintEntrances();
  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={ref}
        className="portfolio min-h-screen bg-background text-foreground"
      >
        <a className="skip-to-content" href="#main-content">
          Skip to content
        </a>
        <Navigation />
        <main id="main-content">
          <Hero />
          <FeaturedProjects />
          <CurrentlyBuilding />
          <About />
          <Skills />
          <EngineeringNotebook />
          <MoreProjects />
          <TechnicalWriting />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
}
