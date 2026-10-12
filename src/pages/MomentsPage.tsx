import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

import "./MomentsPage.css";

function MomentsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".moments-nav", {
        y: -20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })
        .from(
          ".moments-kicker",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .from(
          ".moments-title-line",
          {
            y: 90,
            opacity: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .from(
          ".moments-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.55"
        )
        .from(
          ".moments-signature",
          {
            opacity: 0,
            y: 15,
            duration: 0.7,
          },
          "-=0.4"
        )
        .from(
          ".moments-archive",
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
          },
          "-=0.3"
        );

      gsap.to(".moments-crosshair", {
        rotation: 90,
        duration: 12,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".moments-orbit", {
        rotation: -360,
        duration: 24,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".moments-glow", {
        scale: 1.15,
        opacity: 0.5,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="moments-page" ref={pageRef}>
      <div className="moments-grain" />

      <header className="moments-header">
        <nav className="moments-nav">
          <Link to="/" className="moments-back">
            <span className="moments-back-arrow">←</span>
            <span>BACK TO PORTFOLIO</span>
          </Link>

          <span className="moments-count">04 / 04</span>
        </nav>
      </header>

      <section className="moments-hero">
        <div className="moments-camera-data moments-camera-top">
          <span>35MM</span>
          <span>● REC</span>
        </div>

        <div className="moments-kicker">
          <span>PERSONAL ARCHIVE</span>
          <i />
          <span>OBSERVATIONS</span>
        </div>

        <div className="moments-title">
          <div className="moments-title-line">
            <span>THE</span>
          </div>

          <div className="moments-title-line moments-title-offset">
            <span>MOMENTS</span>
          </div>

          <div className="moments-title-line">
            <span>BETWEEN.</span>
          </div>
        </div>

        <div className="moments-description">
          <p>
            Not every moment is meant
            <br />
            to be planned.
          </p>

          <p>
            Some are simply
            <br />
            noticed.
          </p>
        </div>

        <span className="moments-signature">— NIPPON NITYA</span>

        <div className="moments-crosshair">
          <span className="crosshair-line crosshair-top" />
          <span className="crosshair-line crosshair-right" />
          <span className="crosshair-line crosshair-bottom" />
          <span className="crosshair-line crosshair-left" />
          <span className="crosshair-center" />
        </div>

        <div className="moments-orbit">
          <span />
        </div>

        <div className="moments-glow" />
      </section>

      <section className="moments-archive">
        <div className="archive-line" />

        <div className="archive-content">
          <div className="archive-number">
            <span>ARCHIVE</span>
            <strong>00</strong>
          </div>

          <div className="archive-copy">
            <p className="archive-eyebrow">THE ARCHIVE IS STILL GROWING.</p>

            <h2>
              MORE FRAMES.
              <br />
              <span>MORE STORIES.</span>
            </h2>

            <p className="archive-description">
              A collection of the moments that happen between the photographs —
              the places, people, light and little details worth remembering.
            </p>
          </div>
        </div>

        <div className="archive-footer">
          <span>NIPPON NITYA</span>

          <Link to="/">
            RETURN <span>↑</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default MomentsPage;
