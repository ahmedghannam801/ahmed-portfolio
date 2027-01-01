import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useLenis } from "./hooks/useLenis";
import CustomCursor from "./components/CustomCursor";
import Navigation from "./components/Navigation";
import HeroScene from "./sections/HeroScene";
import HeroContent from "./sections/HeroContent";
import About from "./sections/About";
import Education from "./sections/Education";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Internships from "./sections/Internships";
import Projects from "./sections/Projects";
import DashboardProjects from "./sections/DashboardProjects";
import Certifications from "./sections/Certifications";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

gsap.registerPlugin(ScrollTrigger);

function App() {
  useLenis();

  useEffect(() => {
    // Refresh ScrollTrigger after fonts load
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });

    // Refresh after a short delay to ensure layout is settled
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative">
      <CustomCursor />
      <Navigation />

      {/* 3D Background Canvas - fixed behind everything */}
      <HeroScene />

      {/* Hero Content Overlay */}
      <HeroContent />

      {/* Content sections with higher z-index */}
      <div className="relative" style={{ zIndex: 5, background: "#0a0a0c" }}>
        <About />
        <Education />
        <Skills />
        <Experience />
        <Internships />
        <Projects />
        <DashboardProjects />
        <Certifications />
        <Achievements />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
