import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { photos } from "./data/photo";

import "./App.css";

import Intro from "./components/Intro";
import Hero from "./components/Hero";
import Explore from "./components/Explore";
import Transition from "./components/Transition";
import SelectedFrames from "./components/SelectedFrames";
import About from "./components/About";
import Ending from "./components/Ending";
import PhotoViewer from "./components/PhotoViewer";

import ModelPage from "./pages/ModelPage";
import ConcertPage from "./pages/ConcertPage";
import CommercialPage from "./pages/CommercialPage";
import MomentsPage from "./pages/MomentsPage";

gsap.registerPlugin(ScrollTrigger);

/* =========================================================
   HOME PAGE
========================================================= */

function PortfolioHome() {
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  /* ---------------- LENIS SMOOTH SCROLL ---------------- */

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  /* ---------------- PHOTO VIEWER SCROLL LOCK ---------------- */

  useEffect(() => {
    if (activePhoto !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activePhoto]);

  return (
    <main className="portfolio">
      <Hero />

      <Explore />

      <Transition />

      <SelectedFrames
        onOpenPhoto={(index) => {
          setActivePhoto(index);
        }}
      />

      <About />

      <Ending />

      {/* PHOTO VIEWER */}

      {activePhoto !== null && (
        <PhotoViewer
          activePhoto={activePhoto}
          onClose={() => {
            setActivePhoto(null);
          }}
          onNext={() => {
            setActivePhoto((current) => {
              if (current === null) {
                return 0;
              }

              return (current + 1) % photos.length;
            });
          }}
          onPrevious={() => {
            setActivePhoto((current) => {
              if (current === null) {
                return 0;
              }

              return (
                (current - 1 + photos.length) %
                photos.length
              );
            });
          }}
        />
      )}
    </main>
  );
}

/* =========================================================
   APP CONTENT
========================================================= */

function AppContent() {
  const location = useLocation();

  /*
    IMPORTANT:

    This state exists only while the React application
    is running.

    Therefore:

    - Refresh page      → state resets → Intro plays
    - Hard refresh      → state resets → Intro plays
    - React navigation  → state remains → Intro doesn't play
  */

  const [introFinished, setIntroFinished] = useState(false);

  const isHome = location.pathname === "/";

  const handleIntroComplete = () => {
    setIntroFinished(true);
  };

  return (
    <>
      {/* INTRO ONLY ON HOME PAGE */}

      {isHome && !introFinished && (
        <Intro onComplete={handleIntroComplete} />
      )}

      {/* ROUTES */}

      <Routes>
        <Route
          path="/"
          element={<PortfolioHome />}
        />

        <Route
          path="/model"
          element={<ModelPage />}
        />

        <Route
          path="/concert"
          element={<ConcertPage />}
        />

        <Route
          path="/commercial"
          element={<CommercialPage />}
        />

        <Route
          path="/moments"
          element={<MomentsPage />}
        />
      </Routes>
    </>
  );
}

/* =========================================================
   APP
========================================================= */

function App() {
  return <AppContent />;
}

export default App;