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
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 75%" } }
      );

      gsap.fromTo(
        ".ending-title span",
        { opacity: 0, y: 100, filter: "blur(14px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.3, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 65%" } }
      );

      gsap.fromTo(
        ".ending-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.4, ease: "power3.inOut", scrollTrigger: { trigger: section, start: "top 55%" } }
      );

      gsap.fromTo(
        ".ending-socials a",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".ending-socials", start: "top 88%" } }
      );

      gsap.fromTo(
        ".ending-footer",
        { opacity: 0, y: 20 },
        { opacity: 0.45, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".ending-footer", start: "top 95%" } }
      );
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section className="ending" ref={sectionRef}>
      <div className="ending-content">
        <p className="ending-label">{site.name.toUpperCase()} / KEEP LOOKING</p>

        <div className="ending-line" />

        <h2 className="ending-title">
          <span>Some moments are</span>
          <span><em>meant to be noticed.</em></span>
        </h2>

        <nav className="ending-socials" aria-label="Social links">
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              {social.label}
            </a>
          ))}
        </nav>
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
