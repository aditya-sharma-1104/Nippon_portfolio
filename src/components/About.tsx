import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import portrait from "../assets/optimized/n.webp";

import "./About.css";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      // Kicker
      gsap.fromTo(
        ".about-kicker",
        {
          opacity: 0,
          y: 18,
        },
        {
          opacity: 0.48,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
          },
        }
      );

      // Main heading
      gsap.fromTo(
        ".about-heading-line",
        {
          opacity: 0,
          y: 70,
          clipPath: "inset(100% 0 0 0)",
        },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0 0)",
          duration: 1.2,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
          },
        }
      );

      // Statement
      gsap.fromTo(
        ".about-statement p",
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-statement",
            start: "top 78%",
          },
        }
      );

      // Description
      gsap.fromTo(
        ".about-description p",
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 0.62,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-description",
            start: "top 82%",
          },
        }
      );

      // Portrait entrance
      gsap.fromTo(
        ".portrait-frame",
        {
          opacity: 0,
          y: 80,
          scale: 0.96,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-portrait",
            start: "top 78%",
          },
        }
      );

      // Portrait image movement
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          {
            yPercent: 5,
          },
          {
            yPercent: -5,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      // Portrait metadata
      gsap.fromTo(
        ".portrait-meta-row",
        {
          opacity: 0,
          y: 12,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".portrait-meta",
            start: "top 88%",
          },
        }
      );

      // Bottom words
      gsap.fromTo(
        ".about-bottom span",
        {
          opacity: 0,
          y: 12,
        },
        {
          opacity: 0.38,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-bottom",
            start: "top 90%",
          },
        }
      );
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section className="about" ref={sectionRef}>
      <div className="about-number">02</div>

      <div className="about-layout">
        <div className="about-copy">
          <p className="about-kicker">BEHIND THE LENS</p>

          <h2 className="about-heading">
            <span className="about-heading-line">
              Behind
            </span>

            <span className="about-heading-line about-heading-em">
              the lens.
            </span>
          </h2>

          <div className="about-statement">
            <p>
              Photography is not about capturing everything.
            </p>

            <p>
              It is about noticing what remains.
            </p>
          </div>

          <div className="about-description">
            <p>
              I search for quiet moments in an otherwise loud
              world. My work revolves around stripping away the
              unnecessary until only the genuine essence of a
              scene is left.
            </p>

            <p>
              Whether it is a fleeting expression or the way
              light shapes an empty room, I believe every
              photograph is a subtle conversation between the
              subject and the observer.
            </p>
          </div>
        </div>

        <div className="about-portrait">
          <div className="portrait-frame">
            <div
              className="portrait-image-wrap"
              ref={portraitRef}
            >
              <img
                src={portrait}
                alt="Nippon Nitya portrait"
                draggable="false"
              />
            </div>

            <div className="portrait-overlay">
              <span>PORTRAIT / 01</span>
              <span>N. NITYA</span>
            </div>

            <div className="portrait-corner portrait-corner-tl" />
            <div className="portrait-corner portrait-corner-br" />
          </div>

          <div className="portrait-meta">
            <div className="portrait-meta-row">
              <span>MEDIUM</span>
              <strong>DIGITAL / 35MM</strong>
            </div>

            <div className="portrait-meta-row">
              <span>FOCUS</span>
              <strong>NARRATIVE / LIGHT</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="about-bottom">
        <span>OBSERVE</span>

        <i />

        <span>FRAME</span>

        <i />

        <span>REMEMBER</span>
      </div>
    </section>
  );
}

export default About;