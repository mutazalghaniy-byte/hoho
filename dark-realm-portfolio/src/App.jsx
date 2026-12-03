import { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import MainLayout from "./layouts/MainLayout";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Mountain from "./components/Mountain";
import AboutPage from "./pages/AboutPage";
import EducationPage from "./pages/EducationPage";
import OrganizationPage from "./pages/OrganizationPage";
import ContactPage from "./pages/ContactPage";
import PageLoader from "./components/PageLoader";
import ScrollReveal from "./components/ScrollReveal";
import TacticalCursor from "./components/TacticalCursor";
import EclipseMode from "./components/EclipseMode";
import ChapterMinimap from "./components/ChapterMinimap";
import ForgeAudio from "./components/ForgeAudio";
import "./index.css";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timeout = setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
      return () => clearTimeout(timeout);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

// Halaman Utama (/) tanpa komponen Contact
function HomePage() {
  return (
    <MainLayout>
      <ChapterMinimap />
      <div className="space-y-8 md:space-y-12 pb-16 overflow-x-clip">
        <ScrollReveal direction="up" amount={0.15}>
          <Hero />
        </ScrollReveal>

        <ScrollReveal direction="left" amount={0.15}>
          <Skills />
        </ScrollReveal>

        <ScrollReveal direction="right" amount={0.15}>
          <Mountain />
        </ScrollReveal>
      </div>
    </MainLayout>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const [isPageLoading, setIsPageLoading] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setIsPageLoading(true);
    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 550);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      <PageLoader isLoading={isPageLoading} pathname={location.pathname} />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/organization" element={<OrganizationPage />} />
            <Route path="/organisasi" element={<OrganizationPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contack" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <TacticalCursor />
      <EclipseMode />
      <ForgeAudio />
      <ScrollManager />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}