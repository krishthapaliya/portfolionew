"use client";

import { useState } from "react";
import Navbar from "./navbar";
import Hero from "./hero";
import Stats from "./stats";
import Features from "./features";
import InteractiveBento from "./interactive-bento";
import StackBento from "./stack-bento";
import ProjectsShowcase from "./projects-showcase";
import Testimonials from "./testimonials";
import Footer from "./footer";
import ContactModal from "./contact-modal";

export default function PortfolioShell() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <main className="bg-background text-foreground min-h-screen overflow-x-hidden transition-colors duration-300">
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <Hero onOpenContact={() => setContactOpen(true)} />
      <Stats />
      <Features />
      <InteractiveBento />
      <StackBento />
      <ProjectsShowcase />
      <Testimonials />
      <Footer onOpenContact={() => setContactOpen(true)} />
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </main>
  );
}
