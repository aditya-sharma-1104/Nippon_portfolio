import { useEffect, useState } from "react";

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

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  /* =====================================================
     LENIS + SCROLLTRIGGER
  ===================================================== */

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

  /* =====================================================
     LOCK BODY WHEN PHOTO VIEWER IS OPEN
  ===================================================== */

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
    <>
      {!introFinished && (
        <Intro
          onComplete={() => setIntroFinished(true)}
        />
      )}

      <main className="portfolio">
        <Hero />

        <Explore />

        <Transition />

        <SelectedFrames
          onOpenPhoto={(index) => setActivePhoto(index)}
        />

        <About />

        <Ending />
      </main>

      {activePhoto !== null && (
        <PhotoViewer
          activePhoto={activePhoto}
          onClose={() => setActivePhoto(null)}
          onNext={() =>
            setActivePhoto((current) =>
              current === null
                ? 0
                : (current + 1) % photos.length
            )
          }
          onPrevious={() =>
            setActivePhoto((current) =>
              current === null
                ? 0
                : (current - 1 + photos.length) %
                  photos.length
            )
          }
        />
      )}
    </>
  );
}

export default App;