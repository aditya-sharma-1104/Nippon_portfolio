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
          end: () => `+=${Math.max(getDistance() * 1.2, window.innerHeight * 1.8)}`,
          pin: true,
          scrub: 1.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          pinSpacing: true,

          onUpdate: (self) => {
            const progress = section.querySelector(
              ".gallery-progress"
            ) as HTMLElement | null;

            if (progress) {
              progress.textContent = `${Math.round(
                self.progress * 100
              )
                .toString()
                .padStart(2, "0")}%`;
            }

            const fill = section.querySelector(
              ".progress-fill"
            ) as HTMLElement | null;

            if (fill) {
              fill.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      const cards = gsap.utils.toArray<HTMLElement>(".photo-card");

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0.25,
            scale: 0.96,
            filter: "blur(6px)",
          },
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            ease: "none",

            scrollTrigger: {
              id: `filmReveal-${index}`,
              trigger: card,
              containerAnimation: horizontalTween,
              start: "left 90%",
              end: "left 58%",
              scrub: true,
            },
          }
        );
      });

      // Heading entrance
      gsap.fromTo(
        ".film-heading",
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Small entrance for first image
      gsap.fromTo(
        ".photo-card:first-child",
        {
          y: 45,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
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

  // Custom cursor
  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor) return;

    const moveCursor = (event: MouseEvent) => {
      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.28,
        ease: "power3.out",
        overwrite: true,
      });
    };

    const images = gsap.utils.toArray<HTMLElement>(".photo-image");

    const enterImage = (event: Event) => {
      const target = event.currentTarget as HTMLElement;

      cursor.classList.add("view-cursor-visible");
      target.classList.add("photo-image-active");
    };

    const leaveImage = (event: Event) => {
      const target = event.currentTarget as HTMLElement;

      cursor.classList.remove("view-cursor-visible");
      target.classList.remove("photo-image-active");
    };

    window.addEventListener("mousemove", moveCursor);

    images.forEach((image) => {
      image.addEventListener("mouseenter", enterImage);
      image.addEventListener("mouseleave", leaveImage);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);

      images.forEach((image) => {
        image.removeEventListener("mouseenter", enterImage);
        image.removeEventListener("mouseleave", leaveImage);
      });
    };
  }, []);

  return (
    <section className="film-section" ref={sectionRef}>
      {/* HEADING */}

      <div className="film-heading">
        <div className="film-heading-title">
          <span>01</span>

          <h2>
            Selected
            <br />
            <em>Frames.</em>
          </h2>
        </div>

        <p>
          A collection of moments,
          <br />
          caught somewhere between
          <br />
          light and time.
        </p>
      </div>

      {/* GALLERY */}

      <div className="film-gallery" ref={galleryRef}>
        {photos.map((photo, index) => (
          <article
            className={`photo-card ${index === 0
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
            >
              <img
                src={photo.src}
                alt={photo.alt}
                draggable="false"
              />

              <div className="photo-corner-label">
                {photo.number}
              </div>

              <div className="photo-overlay">
                <span>{photo.number}</span>

                <span>OPEN FRAME</span>
              </div>
            </div>

            <div className="photo-info">
              <span>{photo.number}</span>

              <div>
                <strong>{photo.title}</strong>

                <small>{photo.meta}</small>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* FOOTER */}

      <div className="gallery-footer">
        <div className="gallery-end">
          <span>END OF ROLL</span>
          <i />
        </div>

        <div className="gallery-progress-wrapper">
          <span className="gallery-progress">00%</span>

          <div className="progress-track">
            <div className="progress-fill" />
          </div>
        </div>
      </div>

      {/* CUSTOM CURSOR */}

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