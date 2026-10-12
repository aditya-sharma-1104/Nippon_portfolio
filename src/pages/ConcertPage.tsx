import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./ConcertPage.css";

gsap.registerPlugin(ScrollTrigger);

interface ConcertPhoto {
  number: string;
  src: string;
  title: string;
  meta: string;
  alt: string;
}

const concertPhotoAssets = import.meta.glob<string>(
  "../assets/concert/*.{jpg,jpeg,png}",
  { eager: true, import: "default" }
);

const concertPhotos: ConcertPhoto[] = Object.entries(concertPhotoAssets)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, undefined, { numeric: true }))
  .map(([path, src], index) => {
    const number = String(index + 1).padStart(2, "0");
    const filename = path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "Concert";

    return {
      number,
      src,
      title: "LIVE FRAME",
      meta: "STAGE · ENERGY",
      alt: `Live concert photograph ${number}: ${filename}`,
    };
  });

function ConcertPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".concert-hero-line", {
        y: 80,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power4.out",
      });

      gsap.from(".concert-hero-meta", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.6,
        ease: "power3.out",
      });

      gsap.utils
        .toArray<HTMLElement>(".concert-photo-card")
        .forEach((card, index) => {
          const image = card.querySelector(".concert-photo-image");
          const direction = index % 2 === 0 ? -70 : 70;

          gsap.fromTo(
            card,
            {
              x: direction,
              y: 100,
              opacity: 0,
              rotate: index % 2 === 0 ? -2 : 2,
              scale: 0.9,
            },
            {
              x: 0,
              y: 0,
              opacity: 1,
              rotate: index % 2 === 0 ? -0.6 : 0.6,
              scale: 1,
              duration: 1.15,
              ease: "power4.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            }
          );

          if (image) {
            gsap.fromTo(
              image,
              { scale: 1.16 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.2,
                },
              }
            );
          }
        });

      gsap.to(".concert-crosshair", {
        rotation: 90,
        duration: 8,
        repeat: -1,
        ease: "none",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="concert-page" ref={pageRef}>
      <header className="concert-header">
        <div className="concert-nav">
          <Link to="/" className="concert-back">
            <span className="concert-back-arrow">←</span>
            <span>BACK TO PORTFOLIO</span>
          </Link>

          <span className="concert-count">02 / 04</span>
        </div>
      </header>

      <section className="concert-hero">
        <div className="concert-hero-camera">
          <span>35MM</span>
          <span>● REC</span>
        </div>

        <div className="concert-hero-title">
          <div className="concert-hero-line">
            <span>LIVE</span>
          </div>

          <div className="concert-hero-line concert-hero-offset">
            <span>LOUD</span>
          </div>

          <div className="concert-hero-line">
            <span>UNFILTERED.</span>
          </div>
        </div>

        <div className="concert-crosshair">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="concert-hero-meta">
          <div>
            <span>CONCERT</span>
            <strong>LIVE PHOTOGRAPHY</strong>
          </div>

          <div>
            <span>CAMERA</span>
            <strong>35MM · LOW LIGHT</strong>
          </div>

          <p>
            The crowd.
            <br />
            The lights.
            <br />
            The moment.
          </p>
        </div>
      </section>

      <section className="concert-gallery">
        {concertPhotos.length === 0 ? (
          <div className="concert-empty">
            <span>CONCERT / 00</span>
            <p>Add your concert photographs to begin.</p>
          </div>
        ) : (
          concertPhotos.map((photo, index) => (
            <article
              className={`concert-photo-card concert-photo-${(index % 5) + 1}`}
              key={photo.number}
            >
              <div className="concert-photo-meta">
                <div className="concert-photo-number">
                  <span>FRAME</span>
                  <strong>{photo.number}</strong>
                </div>

                <div className="concert-photo-title">
                  <h2>{photo.title}</h2>
                  <p>{photo.meta}</p>
                </div>

                <span className="concert-photo-index">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(concertPhotos.length).padStart(2, "0")}
                </span>
              </div>

              <div className="concert-photo-frame">
                <img
                  className="concert-photo-image"
                  src={photo.src}
                  alt={photo.alt}
                  draggable="false"
                />

                <div className="concert-photo-hud">
                  <span>35MM</span>
                  <span>F2.8</span>
                  <span>ISO 800</span>
                </div>

                <div className="concert-photo-focus">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </article>
          ))
        )}
      </section>

      <section className="concert-ending">
        <div className="concert-ending-line" />

        <p className="concert-ending-small">
          SOME MOMENTS ARE HEARD.
          <br />
          SOME ARE SEEN.
        </p>

        <h2>
          THE
          <br />
          <span>MOMENT.</span>
        </h2>

        <div className="concert-ending-bottom">
          <span>NIPPON NITYA</span>

          <Link to="/">
            RETURN <span>↑</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ConcertPage;
