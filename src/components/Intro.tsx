import { useEffect, useRef } from "react";
import gsap from "gsap";

import "./Intro.css";

interface IntroProps {
  onComplete: () => void;
}

function Intro({ onComplete }: IntroProps) {
  const introRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const cursorRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const intro = introRef.current;

    if (!intro) return;

    const timeline = gsap.timeline();

    let currentText = "";

    "Through the eyes of Nippon Nitya…"
      .split("")
      .forEach((char, index) => {
        timeline.call(
          () => {
            currentText += char;

            if (textRef.current) {
              textRef.current.textContent =
                currentText;
            }
          },
          [],
          index === 0 ? 0.5 : "+=0.065"
        );
      });

    timeline.to(
      {},
      {
        duration: 1.2,
      }
    );

    timeline.to(cursorRef.current, {
      opacity: 0,
      duration: 0.3,
    });

    timeline.to(".intro-line", {
      y: -40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.inOut",
    });

    timeline.to(
      intro,
      {
        opacity: 0,
        duration: 0.7,
        ease: "power2.inOut",
      },
      "-=0.45"
    );

    timeline.call(() => {
      onComplete();
    });

    return () => {
      timeline.kill();
    };
  }, [onComplete]);

  return (
    <section
      className="intro"
      ref={introRef}
    >
      <div className="intro-line">
        <span ref={textRef}></span>

        <span
          className="intro-cursor"
          ref={cursorRef}
        >
          |
        </span>
      </div>
    </section>
  );
}

export default Intro;