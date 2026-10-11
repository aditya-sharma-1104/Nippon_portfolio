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

/*
  The photos deliberately frame the typography.
  They still originate from the exact center,
  expand outward, hold, and then leave the frame.
*/
function getLayout(index: number, total: number): PhotoLayout {
  const layouts = [
    {
      xVw: -34,
      yVh: -20,
      rotateX: -5,
      rotateY: 8,
      rotateZ: -7,
    },
    {
      xVw: 34,
      yVh: -20,
      rotateX: 5,
      rotateY: -8,
      rotateZ: 7,
    },
    {
      xVw: -40,
      yVh: 3,
      rotateX: 3,
      rotateY: 10,
      rotateZ: -4,
    },
    {
      xVw: 40,
      yVh: 4,
      rotateX: -3,
      rotateY: -10,
      rotateZ: 4,
    },
    {
      xVw: -31,
      yVh: 27,
      rotateX: -4,
      rotateY: 8,
      rotateZ: 6,
    },
    {
      xVw: 31,
      yVh: 27,
      rotateX: 4,
      rotateY: -8,
      rotateZ: -6,
    },
    {
      xVw: -17,
      yVh: -32,
      rotateX: 4,
      rotateY: 6,
      rotateZ: -5,
    },
    {
      xVw: 17,
      yVh: 32,
      rotateX: -4,
      rotateY: -6,
      rotateZ: 5,
    },
  ];

  const position = layouts[index % layouts.length];

  const ring = index % 3;

  return {
    xVw: position.xVw,
    yVh: position.yVh,
    z: -30 + ring * 35,
    rotateX: position.rotateX,
    rotateY: position.rotateY,
    rotateZ: position.rotateZ,

    width: `clamp(125px, ${8 + (index % 3) * 1.3}vw, 220px)`,

    aspectRatio: index % 3 === 0 ? 0.78 : 0.72,

    scale: 0.92 + (index % 3) * 0.04,

    zIndex: 20 + index,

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

      /*
        Main cinematic timeline:
        1. Photos emerge from center
        2. Typography appears
        3. Photos frame the typography
        4. Composition holds
        5. Photos move away
      */
      const timeline = gsap.timeline({
        defaults: {
          ease: "none",
        },

        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () =>
            `+=${Math.max(window.innerHeight * 3, 2200)}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      /*
        PHOTOS
      */
      photos.forEach((photo, index) => {
        const layout = getLayout(index, photos.length);

        const targetX = () =>
          (layout.xVw * window.innerWidth) / 100;

        const targetY = () =>
          (layout.yVh * window.innerHeight) / 100;

        /*
          Slightly staggered entrance.
          Every image begins from the same central point.
        */
        const enterStart =
          0.08 + layout.stagger * 0.38;

        /*
          Exit timing is intentionally close together
          so the whole composition feels like one movement.
        */
        const exitStart =
          1.65 + layout.stagger * 0.07;

        timeline.fromTo(
          photo,
          {
            x: 0,
            y: 0,
            z: -1000,

            scale: 0.02,

            rotationX: layout.rotateX * 3,
            rotationY: layout.rotateY * 3,
            rotationZ: layout.rotateZ * 2,

            opacity: 0,
          },
          {
            x: targetX,
            y: targetY,

            z: layout.z,

            scale: layout.scale,

            rotationX: layout.rotateX,
            rotationY: layout.rotateY,
            rotationZ: layout.rotateZ,

            opacity: 1,

            duration: 0.55,

            ease: "power3.out",

            immediateRender: false,
          },
          enterStart
        );

        /*
          Hold the photos around the typography,
          then push them away from the composition.
        */
        timeline.to(
          photo,
          {
            x: () => targetX() * 1.55,
            y: () => targetY() * 1.55,

            z: layout.z + 500,

            scale: layout.scale * 0.45,

            rotationX:
              layout.rotateX +
              (index % 2 === 0 ? 20 : -20),

            rotationY:
              layout.rotateY +
              (index % 2 === 0 ? 30 : -30),

            rotationZ:
              layout.rotateZ +
              (index % 2 === 0 ? 10 : -10),

            opacity: 0,

            duration: 0.5,

            ease: "power3.in",
          },
          exitStart
        );
      });

      /*
        TITLE
      */

      timeline.fromTo(
        ".transition-title-line span",
        {
          yPercent: 115,
        },
        {
          yPercent: 0,

          duration: 0.42,

          stagger: 0.07,

          ease: "power4.out",
        },
        0.42
      );

      /*
        SUBTITLE
      */

      timeline.fromTo(
        ".transition-subtitle",
        {
          opacity: 0,
          y: 18,
        },
        {
          opacity: 1,
          y: 0,

          duration: 0.32,

          ease: "power3.out",
        },
        0.78
      );

      /*
        TOP HUD
      */

      timeline.fromTo(
        ".transition-top",
        {
          opacity: 0,
          y: -8,
        },
        {
          opacity: 1,
          y: 0,

          duration: 0.25,
        },
        0
      );

      /*
        BOTTOM HUD
      */

      timeline.fromTo(
        ".transition-line",
        {
          scaleX: 0,
        },
        {
          scaleX: 1,

          duration: 2.7,
        },
        0
      );

      timeline.fromTo(
        ".transition-meta",
        {
          opacity: 0,
          y: 10,
        },
        {
          opacity: 1,
          y: 0,

          duration: 0.3,

          ease: "power3.out",
        },
        0.18
      );

      /*
        GRID
      */

      timeline.fromTo(
        ".transition-grid",
        {
          opacity: 0.25,
        },
        {
          opacity: 0.7,

          duration: 2.8,
        },
        0
      );

      ScrollTrigger.refresh();
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="transition-section"
    >
      <div
        className="transition-grid"
        aria-hidden="true"
      />

      <div className="transition-perspective">
        <div className="transition-stage">
          {images.map((image, index) => {
            const layout = getLayout(
              index,
              images.length
            );

            return (
              <div
                className="transition-photo-anchor"
                key={image.src}
                style={{
                  left: "50%",
                  top: "50%",

                  width: layout.width,

                  aspectRatio:
                    layout.aspectRatio,

                  zIndex: layout.zIndex,
                }}
              >
                <div className="transition-photo-motion">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="eager"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* TOP CAMERA HUD */}
      <div className="transition-top">
        <span>NIPPON NITYA</span>

        <span>SELECTED FRAMES</span>
      </div>

      {/* CENTER TYPOGRAPHY */}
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
          A collection of moments, observed rather
          than staged.
        </p>
      </div>

      {/* BOTTOM CAMERA HUD */}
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