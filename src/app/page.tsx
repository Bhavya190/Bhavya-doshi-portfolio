"use client";

import { useState, useEffect } from "react";
import { LayoutGroup } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Certificates from "@/components/sections/Certificates";
import Resume from "@/components/sections/Resume";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    if (!introComplete) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [introComplete]);

  return (
    <LayoutGroup>
      {/* Floating Header */}
      <Navbar introComplete={introComplete} />

      {/* Main Single-Page Sections Container */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onIntroComplete={() => setIntroComplete(true)} />

        {/* About Me Section */}
        <About />

        {/* Experience Section */}
        <Experience />

        {/* Education Section */}
        <Education />

        {/* Projects Section */}
        <Projects />

        {/* Skills Section */}
        <Skills />

        {/* Certificates Section */}
        <Certificates />

        {/* Resume Section */}
        <Resume />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </LayoutGroup>
  );
}
