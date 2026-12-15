
import { useEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import { COLOR } from "./colors/color";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contacts from "./pages/Contacts";
import Resume from "./pages/Resume";
import ProjectDetails from "./pages/ProjectDetails";

import Background from "./components/Background";
import CustomCursor from "./components/CustomCursor";

const PortfolioHome = () => {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const resumeRef = useRef(null);
  const contactRef = useRef(null);

  const [activeSection, setActiveSection] = useState("home");

  const location = useLocation();

  useEffect(() => {
    const sectionRefs = {
      home: homeRef,
      about: aboutRef,
      projects: projectsRef,
      resume: resumeRef,
      contact: contactRef,
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-80px 0px -40% 0px",
        threshold: 0,
      }
    );

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => observer.disconnect();
  }, []);

  // Handle navigation back to a portfolio section.
  useEffect(() => {
    if (!location.hash) return;

    const sectionId = location.hash.replace("#", "");

    const timeout = setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);

    return () => clearTimeout(timeout);
  }, [location.hash]);

  return (
    <div
      className={`relative min-h-screen ${COLOR.PRIMARY_COLOR} font-sans scroll-smooth`}
    >
      <CustomCursor />

      <Background />

      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[-10%] top-[-10%] h-[50%] w-[50%] animate-pulse rounded-full bg-blue-500/10 blur-[120px]" />

        <div
          className="absolute bottom-[-10%] right-[-10%] h-[50%] w-[50%] animate-pulse rounded-full bg-amber-500/10 blur-[120px]"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10">
        <Navbar activeSection={activeSection} />

        <section
          id="home"
          ref={homeRef}
          className="relative flex min-h-[90vh] scroll-mt-24 items-center justify-center overflow-hidden bg-transparent p-8"
        >
          <Home />
        </section>

        <section
          id="about"
          ref={aboutRef}
          className="scroll-mt-24 border-b border-t border-gray-800 bg-gray-900/80 px-4 py-24 backdrop-blur-sm sm:px-6 lg:px-8"
        >
          <About />
        </section>

        <section
          id="projects"
          ref={projectsRef}
          className="scroll-mt-24 bg-transparent px-4 py-24 sm:px-6 lg:px-8"
        >
          <Projects />
        </section>

        <section
          id="resume"
          ref={resumeRef}
          className="scroll-mt-24 border-b border-t border-gray-800 bg-gray-900/80 px-4 py-24 backdrop-blur-sm sm:px-6 lg:px-8"
        >
          <Resume />
        </section>

        <section
          id="contact"
          ref={contactRef}
          className="scroll-mt-24 bg-transparent px-4 py-24 sm:px-6 lg:px-8"
        >
          <Contacts />
        </section>

        <Footer />
      </div>
    </div>
  );
};

const AppRoutes = () => {
  return (
    <>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/projects/:projectId" element={<ProjectDetails />} />
      </Routes>
    </>
  );
};


function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
