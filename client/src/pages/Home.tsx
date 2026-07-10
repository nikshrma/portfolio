// Home — Nikhil Sharma Portfolio
// Assembles all sections in order.
// All content is data-driven — no hardcoded portfolio info in components.

import Navigation from "@/components/layout/Navigation";
import PageLoader from "@/components/layout/PageLoader";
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
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageLoader />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <FeaturedProjects />
        <CurrentlyBuilding />
        <EngineeringNotebook />
        <MoreProjects />
        <TechnicalWriting />
        <Contact />
      </main>
    </div>
  );
}
