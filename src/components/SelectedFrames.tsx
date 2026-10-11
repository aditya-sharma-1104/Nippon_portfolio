import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { photos } from "../data/photo";
import "./SelectedFrames.css";

gsap.registerPlugin(ScrollTrigger);

interface SelectedFramesProps {
  onOpenPhoto: (index: number) => void;
}

function SelectedFrames({ onOpenPhoto }: SelectedFramesProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const gallery = galleryRef.current;

    if (!section || !gallery) return;

    const progressElement =
      section.querySelector<HTMLElement>(".gallery-progress");
    const progressFill =
      section.querySelector<HTMLElement>(".progress-fill");
    const endMarker =
      section.querySelector<HTMLElement>(".film-end-marker");

    const ctx = gsap.context(() => {
      const getDistance = () =>
        Math.max(0, gallery.scrollWidth - window.innerWidth);

      const horizontalTween = gsap.to(gallery, {
        x: () => -getDistance(),
        ease: "none",

        scrollTrigger: {
          id: "filmGallery",
          trigger: section,
          start: "top top",

          end: () =>
            `+=${Math.max(
              getDistance() * 1.25,
              window.innerHeight * 1.9
            )}`,

          pin: true,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          pinSpacing: true,

          onUpdate: (self) => {
            if (progressElement) {
              progressElement.textContent = `${Math.round(
                self.progress * 100
              )
                .toString()
                .padStart(2, "0")}%`;
            }

            if (progressFill) {
              progressFill.style.transform = `scaleX(${self.progress})`;
            }

            if (endMarker) {
              const endProgress = gsap.utils.clamp(
                0,
                1,
                (self.progress - 0.72) / 0.28
              );

              endMarker.style.setProperty(
                "--end-progress",
                endProgress.toString()
              );
            }
          },
        },
      });

      /*
       * PHOTO REVEAL
       *
       * Much softer than the previous blur-heavy reveal.
       * The images now feel like actual photographs entering
       * a film strip rather than UI cards loading.
       */

      const cards = gsap.utils.toArray<HTMLElement>(
        ".photo-card"
      );

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0.35,
            scale: 0.975,
          },
          {
            opacity: 1,
            scale: 1,
            ease: "none",

            scrollTrigger: {
              id: `filmReveal-${index}`,
              trigger: card,
              containerAnimation: horizontalTween,
              start: "left 88%",
              end: "left 55%",
              scrub: true,
            },
          }
        );
      });

      /*
       * HEADING
       */

      gsap.fromTo(
        ".film-heading",
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",

          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      /*
       * Small cinematic line beneath heading
       */

      gsap.fromTo(
        ".film-heading-line",
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.out",

          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      /*
       * END OF ROLL
       */

      gsap.fromTo(
        ".gallery-footer",
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",

          scrollTrigger: {
            trigger: section,
            start: "bottom 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      /*
       * Keep the ending of the film roll subtly soft
       * as the gallery hands off to the next section.
       */
      gsap.fromTo(
        ".film-end-marker",
        {
          filter: "blur(0px)",
        },
        {
          filter: "blur(0.8px)",
          ease: "none",

          scrollTrigger: {
            trigger: ".film-end-marker",
            containerAnimation: horizontalTween,
            start: "left 38%",
            end: "left 10%",
            scrub: true,
          },
        }
      );

      ScrollTrigger.refresh();
    }, section);

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, []);

  /*
   * CUSTOM VIEW CURSOR
   */

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor) return;

    const moveCursor = (event: MouseEvent) => {
      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.25,
        ease: "power3.out",
        overwrite: true,
      });
    };

    const images = gsap.utils.toArray<HTMLElement>(
      ".photo-image"
    );

    const enterImage = (event: Event) => {
      const target =
        event.currentTarget as HTMLElement;

      cursor.classList.add("view-cursor-visible");
      target.classList.add("photo-image-active");
    };

    const leaveImage = (event: Event) => {
      const target =
        event.currentTarget as HTMLElement;

      cursor.classList.remove("view-cursor-visible");
      target.classList.remove("photo-image-active");
    };

    window.addEventListener("mousemove", moveCursor);

    images.forEach((image) => {
      image.addEventListener("mouseenter", enterImage);
      image.addEventListener("mouseleave", leaveImage);
    });

    return () => {
      window.removeEventListener(
        "mousemove",
        moveCursor
      );

      images.forEach((image) => {
        image.removeEventListener(
          "mouseenter",
          enterImage
        );

        image.removeEventListener(
          "mouseleave",
          leaveImage
        );
      });
    };
  }, []);

  return (
    <section
      className="film-section"
      ref={sectionRef}
    >
      {/* =====================================================
          HEADING
      ===================================================== */}

      <div className="film-heading">
        <div className="film-heading-title">
          <span>01 / SELECTED WORK</span>

          <h2>
            Selected
            <br />
            <em>Frames.</em>
          </h2>

          <div className="film-heading-line" />
        </div>

        <p>
          A collection of moments,
          <br />
          caught somewhere between
          <br />
          light and time.
        </p>
      </div>

      {/* =====================================================
          GALLERY
      ===================================================== */}

      <div
        className="film-gallery"
        ref={galleryRef}
      >
        {photos.map((photo, index) => (
          <article
            className={`photo-card ${
              index === 0
                ? "photo-card-large"
                : index === 1
                  ? "photo-card-small"
                  : index === 2
                    ? "photo-card-tall"
                    : "photo-card-wide"
            }`}
            key={photo.number}
          >
            <div
              className="photo-image"
              onClick={() => onOpenPhoto(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" ||
                  event.key === " "
                ) {
                  onOpenPhoto(index);
                }
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                draggable="false"
              />

              {/* Camera-style corner information */}

              <div className="photo-corner-label">
                <span>FRAME</span>
                <strong>{photo.number}</strong>
              </div>

              <div className="photo-top-meta">
                <span>35MM</span>
                <span>F1.8</span>
              </div>

              {/* Hover overlay */}

              <div className="photo-overlay">
                <span>{photo.camera}</span>

                <span className="open-frame">
                  OPEN FRAME
                  <i />
                </span>
              </div>
            </div>

            {/* Photo metadata */}

            <div className="photo-info">
              <span className="photo-info-number">
                {photo.number}
              </span>

              <div className="photo-info-main">
                <strong>{photo.title}</strong>

                <small>{photo.meta}</small>
              </div>

              <span className="photo-info-index">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
            </div>
          </article>
        ))}

        {/* ===================================================
            END OF FILM
        =================================================== */}

        <div className="film-end-marker">
          <div className="film-end-top">
            <span>END</span>
            <span>OF</span>
            <span>ROLL</span>
          </div>

          <div className="film-end-line" />

          <div className="film-end-reel">
            <span />
            <span />
            <span />
          </div>

          <small>ROLL 01 · NO MORE FRAMES</small>
        </div>
      </div>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <div className="gallery-footer">
        <div className="gallery-end">
          <span>END OF ROLL</span>
          <i />
        </div>

        <div className="gallery-progress-wrapper">
          <span className="gallery-progress">
            00%
          </span>

          <div className="progress-track">
            <div className="progress-fill" />
          </div>
        </div>
      </div>

      {/* =====================================================
          CUSTOM CURSOR
      ===================================================== */}

      <div
        className="global-view-cursor"
        ref={cursorRef}
      >
        <span>VIEW</span>
        <i />
      </div>
    </section>
  );
}

export default SelectedFrames;