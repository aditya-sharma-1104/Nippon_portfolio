import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import portrait from "../assets/optimized/n.webp";
import "./About.css";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-kicker",
        { opacity: 0, y: 20 },
        { opacity: 0.5, y: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 75%" } }
      );

      gsap.fromTo(
        ".about h2",
        { opacity: 0, y: 80, filter: "blur(12px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 68%" } }
      );

      gsap.fromTo(
        ".about-statement",
        { opacity: 0, y: 45 },
        { opacity: 1, y: 0, duration: 1, delay: 0.15, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 55%" } }
      );

      gsap.fromTo(
        ".about-description",
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".about-description", start: "top 85%" } }
      );

      gsap.fromTo(
        ".portrait-frame",
        { opacity: 0, y: 70, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".about-portrait", start: "top 75%" } }
      );

      gsap.fromTo(
        ".portrait-meta",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: "power3.out", scrollTrigger: { trigger: ".portrait-meta", start: "top 90%" } }
      );

      gsap.fromTo(
        ".about-bottom span",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".about-bottom", start: "top 90%" } }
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
          <h2>
            Behind
            <br />
            <em>the lens.</em>
          </h2>

          <div className="about-statement">
            <p>Photography is not about capturing everything.</p>
            <p>It is about noticing what remains.</p>
          </div>

          <div className="about-description">
            <p>
              I search for quiet moments in an otherwise loud world.
              My work revolves around stripping away the unnecessary
              until only the genuine essence of a scene is left.
            </p>
            <p>
              Whether it is a fleeting expression or the way light
              shapes an empty room, I believe every photograph is a
              subtle conversation between the subject and the observer.
            </p>
          </div>
        </div>

        <div className="about-portrait">
          <div className="portrait-frame">
            <img src={portrait} alt="Nippon Nitya Portrait" />
            <div className="portrait-overlay">
              <span>PORTRAIT / 01</span>
              <span>N. NITYA</span>
            </div>
          </div>
          <div className="portrait-meta">
            <span>MEDIUM</span>
            <span>DIGITAL / 35MM</span>
            <span>FOCUS</span>
            <span>NARRATIVE / LIGHT</span>
          </div>
        </div>
      </div>

      <div className="about-bottom">
        <span>OBSERVE</span>
        <span>FRAME</span>
        <span>REMEMBER</span>
      </div>
    </section>
  );
}

export default About;
