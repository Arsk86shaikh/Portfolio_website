import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./Components/Navbar";
import HeroSection from "./Components/HeroSection";
import AboutSection from "./Components/AboutSection";
import Experience from "./Components/Experience";
import ContactSection from "./Components/ContactSection";
import Footer from "./Components/Footer";
import SkillsAbilities from "./Components/Skills&Abilities";
import Education from "./Components/Eductions";
import Projects from "./Components/Projects";
import Certificates from "./Components/Certificates";
import ScrollToTopButton from "./Components/ScrollToTopButton";
import ThemeCustomizer from "./Components/ThemeCustomizer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <AboutSection />
                <Experience />
                <SkillsAbilities />
                <Education />
                <Projects />
                <Certificates />
                <ContactSection />
                <ThemeCustomizer />
                <ScrollToTopButton />
              </>
            }
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;