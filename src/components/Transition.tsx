import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Transition.css";

gsap.registerPlugin(ScrollTrigger);

interface TransitionImage {
  src: string;
  alt: string;
}

interface PhotoLayout {
  xVw: number;
  yVh: number;
  z: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  width: string;
  aspectRatio: number;
  scale: number;
  zIndex: number;
  stagger: number;
}

const imageModules = import.meta.glob<string>(
  "../assets/optimized/Transition/*.webp",
  {
    eager: true,
    import: "default",
    query: "?url",
  }
);

const images: TransitionImage[] = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({
    src,
    alt:
      path
        .split("/")
        .pop()
        ?.replace(/\.[^.]+$/, "")
        .replace(/[-_]+/g, " ") ?? "Photograph",
  }));

function getLayout(index: number, total: number): PhotoLayout {
  const angle = (index / Math.max(total, 1)) * Math.PI * 2 + 0.4;
  const ring = index % 3;
  const radius = 18 + ring * 10 + (index % 2) * 6;
  const depth = -280 + ring * 140 + Math.sin(angle * 2) * 90;

  return {
    xVw: Math.cos(angle) * radius,
    yVh: Math.sin(angle) * radius * 0.55,
    z: depth,
    rotateX: -18 + (index % 5) * 9,
    rotateY: (index % 2 === 0 ? -1 : 1) * (28 + (index % 4) * 14),
    rotateZ: (index % 2 === 0 ? -1 : 1) * (6 + (index % 3) * 3),
    width: `clamp(64px, ${6.5 + (index % 3) * 1.8}vw, 190px)`,
    aspectRatio: index % 3 === 0 ? 1 : 0.72,
    scale: 0.78 + (index % 4) * 0.06,
    zIndex: 10 + Math.round((depth + 400) / 80),
    stagger: total <= 1 ? 0 : index / (total - 1),
  };
}

function Transition() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const photos = gsap.utils.toArray<HTMLElement>(
        ".transition-photo-motion"
      );

      gsap.set(".transition-stage", {
        transformPerspective: 1400,
        transformStyle: "preserve-3d",
      });

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(window.innerHeight * 3, 2000)}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline.fromTo(
        ".transition-title-line span",
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.04,
          ease: "power3.out",
        },
        0
      );

      timeline.fromTo(
        ".transition-subtitle",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" },
        0.12
      );

      photos.forEach((photo, index) => {
        const layout = getLayout(index, photos.length);

        const targetX = () => (layout.xVw * window.innerWidth) / 100;
        const targetY = () => (layout.yVh * window.innerHeight) / 100;

        const enterStart = 0.14 + layout.stagger * 0.55;
        const exitStart = 1.55 + layout.stagger * 0.35;

        timeline.fromTo(
          photo,
          {
            x: 0,
            y: 0,
            z: -900,
            scale: 0.04,
            rotationX: layout.rotateX * 2.5,
            rotationY: layout.rotateY * 2,
            rotationZ: layout.rotateZ * 2,
            opacity: 0,
          },
          {
            x: () => targetX(),
            y: () => targetY(),
            z: layout.z,
            scale: layout.scale,
            rotationX: layout.rotateX,
            rotationY: layout.rotateY,
            rotationZ: layout.rotateZ,
            opacity: 1,
            duration: 0.42,
            ease: "power2.out",
            immediateRender: false,
          },
          enterStart
        );

        timeline.to(
          photo,
          {
            x: () => targetX() * 1.35,
            y: () => targetY() * 1.35,
            z: layout.z + 420,
            scale: layout.scale * 0.55,
            rotationX: layout.rotateX + (index % 2 === 0 ? 22 : -22),
            rotationY: layout.rotateY + (index % 2 === 0 ? 35 : -35),
            rotationZ: layout.rotateZ + (index % 2 === 0 ? 12 : -12),
            opacity: 0,
            duration: 0.48,
            ease: "power2.in",
          },
          exitStart
        );
      });

      timeline.fromTo(
        ".transition-grid",
        { opacity: 0.35 },
        { opacity: 1, duration: 2.8 },
        0
      );

      timeline.fromTo(
        ".transition-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 2.8 },
        0
      );

      timeline.fromTo(
        ".transition-meta",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" },
        0.1
      );

      ScrollTrigger.refresh();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="transition-section">
      <div className="transition-grid" aria-hidden="true" />

      <div className="transition-perspective">
        <div className="transition-stage">
          {images.map((image, index) => {
            const layout = getLayout(index, images.length);

            return (
              <div
                className="transition-photo-anchor"
                key={image.src}
                style={{
                  left: "50%",
                  top: "50%",
                  width: layout.width,
                  aspectRatio: layout.aspectRatio,
                  zIndex: layout.zIndex,
                }}
              >
                <div className="transition-photo-motion">
                  <img src={image.src} alt={image.alt} loading="lazy" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="transition-top">
        <span>NIPPON NITYA</span>
        <span>SELECTED FRAMES</span>
      </div>

      <div className="transition-content">
        <div className="transition-title">
          <div className="transition-title-line">
            <span>Some</span>
          </div>
          <div className="transition-title-line">
            <span>moments</span>
          </div>
          <div className="transition-title-line">
            <span>stay.</span>
          </div>
        </div>

        <p className="transition-subtitle">
          A collection of moments, observed rather than staged.
        </p>
      </div>

      <div className="transition-bottom">
        <div className="transition-line" />
        <div className="transition-meta">
          <span>02</span>
          <span>SCROLL TO EXPLORE</span>
          <span>↓</span>
        </div>
      </div>
    </section>
  );
}

export default Transition;
