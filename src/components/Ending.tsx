import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "../data/site";
import "./Ending.css";

gsap.registerPlugin(ScrollTrigger);

function Ending() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ending-label",
        { opacity: 0, y: 20 },
        {
          opacity: 0.48,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
          },
        }
      );

      gsap.fromTo(
        ".ending-title-line",
        {
          opacity: 0,
          y: 90,
          clipPath: "inset(100% 0 0 0)",
        },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0 0)",
          duration: 1.25,
          stagger: 0.14,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 68%",
          },
        }
      );

      gsap.fromTo(
        ".ending-line",
        {
          scaleX: 0,
          transformOrigin: "left center",
        },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: section,
            start: "top 62%",
          },
        }
      );

      gsap.fromTo(
        ".ending-socials a",
        {
          opacity: 0,
          y: 18,
        },
        {
          opacity: 0.65,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ending-socials",
            start: "top 88%",
          },
        }
      );

      gsap.fromTo(
        ".ending-footer",
        {
          opacity: 0,
          y: 18,
        },
        {
          opacity: 0.45,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ending-footer",
            start: "top 94%",
          },
        }
      );

      gsap.fromTo(
        ".ending-index",
        {
          opacity: 0,
          scale: 0.8,
        },
        {
          opacity: 0.2,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="ending" ref={sectionRef}>
      <div className="ending-index">03</div>

      <div className="ending-content">
        <div className="ending-top">
          <p className="ending-label">
            {site.name.toUpperCase()} / KEEP LOOKING
          </p>

          <span className="ending-roll">ROLL 01 — COMPLETE</span>
        </div>

        <div className="ending-main">
          <div className="ending-line" />

          <h2 className="ending-title">
            <span className="ending-title-line">Some moments are</span>
            <span className="ending-title-line">
              <em>meant to be noticed.</em>
            </span>
          </h2>

          <p className="ending-note">
            The frame ends here.
            <br />
            The story doesn't.
          </p>

          <nav className="ending-socials" aria-label="Social links">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                <span>{social.label}</span>
                <i>↗</i>
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="ending-footer">
        <span>{site.name.toUpperCase()}</span>
        <span>{site.title.toUpperCase()}</span>
        <span>{site.year}</span>
      </div>
    </section>
  );
}

export default Ending;