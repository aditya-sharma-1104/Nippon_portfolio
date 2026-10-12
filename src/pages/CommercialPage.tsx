import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import commercial01 from "../assets/commercial/commercial1.mp4";
import commercial02 from "../assets/commercial/commercial2.mp4";

import "./CommercialPage.css";

gsap.registerPlugin(ScrollTrigger);

const videos = [
  {
    number: "01",
    src: commercial01,
    title: "COMMERCIAL FILM",
    meta: "CAMPAIGN · MOTION",
  },
  {
    number: "02",
    src: commercial02,
    title: "COMMERCIAL FILM",
    meta: "CAMPAIGN · MOTION",
  },
];

function CommercialPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".commercial-intro > *", {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils
        .toArray<HTMLElement>(".commercial-card")
        .forEach((card) => {
          const video = card.querySelector(".commercial-video");
          const details = card.querySelector(".commercial-details");

          gsap.from(card, {
            y: 100,
            scale: 0.82,
            opacity: 0,
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          });

          if (video) {
            gsap.fromTo(
              video,
              { scale: 1.12 },
              {
                scale: 1,
                duration: 1.4,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  end: "top 35%",
                  scrub: 1,
                },
              }
            );
          }

          if (details) {
            gsap.from(details, {
              opacity: 0,
              y: 20,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 70%",
                toggleActions: "play none none reverse",
              },
            });
          }
        });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="commercial-page" ref={pageRef}>
      <header className="commercial-header">
        <div className="commercial-nav">
          <Link to="/" className="commercial-back">
            <span className="commercial-back-arrow">←</span>
            <span>BACK TO PORTFOLIO</span>
          </Link>

          <span className="commercial-count">04 / 04</span>
        </div>

        <div className="commercial-intro">
          <p className="commercial-kicker">
            NIPPON NITYA <span>·</span> MOTION
          </p>

          <h1>COMMERCIAL</h1>

          <div className="commercial-intro-bottom">
            <p>
              Campaigns, movement and visual stories
              <br />
              captured through motion.
            </p>

            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </div>
      </header>

      <section className="commercial-gallery">
        {videos.map((video, index) => (
          <article
            className={`commercial-card commercial-card-${index + 1}`}
            key={video.number}
          >
            <div className="commercial-details">
              <div className="commercial-frame-info">
                <span>FILM</span>
                <strong>{video.number}</strong>
              </div>

              <div className="commercial-title">
                <h2>{video.title}</h2>
                <p>{video.meta}</p>
              </div>

              <div className="commercial-status">
                <i />
                <span>PLAYING</span>
              </div>
            </div>

            <div className="commercial-video-wrap">
              <video
                className="commercial-video"
                src={video.src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />

              <div className="commercial-overlay">
                <div className="commercial-rec">
                  <i />
                  <span>REC</span>
                </div>

                <span>35MM · MOTION</span>
              </div>

              <div className="commercial-focus">
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="commercial-corner top-left" />
              <div className="commercial-corner top-right" />
              <div className="commercial-corner bottom-left" />
              <div className="commercial-corner bottom-right" />
            </div>
          </article>
        ))}
      </section>

      <footer className="commercial-footer">
        <div className="commercial-footer-brand">
          <strong>NIPPON NITYA</strong>
          <span>VISUAL STORYTELLER</span>
        </div>

        <Link to="/" className="commercial-return">
          RETURN <span>↑</span>
        </Link>
      </footer>
    </main>
  );
}

export default CommercialPage;
