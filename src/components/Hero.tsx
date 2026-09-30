import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { photos } from "../data/photo";
import "./Hero.css";

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animations
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      
      tl.fromTo(imageRef.current, 
        { scale: 1.1, filter: "blur(10px) brightness(0.4)" },
        { scale: 1, filter: "blur(0px) brightness(0.8)", duration: 2.5 }
      )
      .fromTo(uiRef.current, 
        { opacity: 0 }, 
        { opacity: 1, duration: 1.5 }, 
        "-=1.5"
      )
      .fromTo(".name-part", 
        { y: 100, opacity: 0, rotateZ: 2 },
        { y: 0, opacity: 1, rotateZ: 0, duration: 1.2, stagger: 0.1 },
        "-=2"
      )
      .fromTo(".profession, .hero-subtitle",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 1 },
        "-=1"
      );

      // Scroll parallax
      gsap.to(imageRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });
      
      gsap.to(".camera-name", {
        y: -100,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="camera-scene" ref={heroRef}>
      <div className="camera-image">
        <img
          ref={imageRef}
          src={photos[0].src}
          alt="Photography"
        />
      </div>
      <div className="camera-overlay"></div>

      {/* CAMERA INTERFACE */}
      <div className="camera-ui" ref={uiRef}>
        <div className="camera-top">
          <span>NIPPON NITYA</span>
          <div className="camera-status">
            <span className="battery">▮▮▮</span>
            <span>35MM</span>
          </div>
        </div>

        {/* FOCUS */}
        <div className="focus-area">
          <div className="focus-label">AF</div>
          <div className="focus-corners">
            <span className="corner top-left" />
            <span className="corner top-right" />
            <span className="corner bottom-left" />
            <span className="corner bottom-right" />
          </div>
          <span className="focus-cross">+</span>
          <span className="focus-locked">FOCUS LOCKED</span>
        </div>

        {/* CAMERA BOTTOM */}
        <div className="camera-bottom">
          <div className="recording">
            <span />REC
          </div>
          <div className="settings">
            <span>1/250</span>
            <span>F1.8</span>
            <span>ISO 400</span>
          </div>
        </div>
      </div>

      {/* NAME */}
      <div className="camera-name">
        <span className="profession">PHOTOGRAPHER</span>
        <h1 className="name" ref={nameRef}>
          <div className="name-wrapper"><span className="name-part">NIPPON</span></div>
          <div className="name-wrapper"><span className="name-part">NITYA</span></div>
        </h1>
        <small className="hero-subtitle">VISUAL STORYTELLER</small>
      </div>

      {/* SCROLL */}
      <div className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <i />
      </div>
    </section>
  );
}

export default Hero;