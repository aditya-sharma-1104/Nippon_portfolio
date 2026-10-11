import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { photos } from "../data/photo";
import gsap from "gsap";
import "./PhotoViewer.css";

interface PhotoViewerProps {
  activePhoto: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

function PhotoViewer({
  activePhoto,
  onClose,
  onNext,
  onPrevious,
}: PhotoViewerProps) {
  const photo = photos[activePhoto];

  const cursorRef = useRef<HTMLDivElement>(null);

  const [cursorText, setCursorText] =
    useState("CLOSE");

  const [cursorDirection, setCursorDirection] =
    useState<"prev" | "next" | "close">("close");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight") {
        onNext();
      }

      if (event.key === "ArrowLeft") {
        onPrevious();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, [onClose, onNext, onPrevious]);

  /*
   * ---------------------------------------------------------
   * CURSOR
   * ---------------------------------------------------------
   */

  const handleMouseMove = (e: MouseEvent) => {
    if (!cursorRef.current) return;

    gsap.to(cursorRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.18,
      ease: "power3.out",
      overwrite: true,
    });

    const width = window.innerWidth;
    const x = e.clientX;

    if (x < width * 0.25) {
      setCursorText("PREV");
      setCursorDirection("prev");
    } else if (x > width * 0.75) {
      setCursorText("NEXT");
      setCursorDirection("next");
    } else {
      setCursorText("CLOSE");
      setCursorDirection("close");
    }
  };

  /*
   * ---------------------------------------------------------
   * CLICK ZONES
   * ---------------------------------------------------------
   */

  const handleClick = (e: MouseEvent) => {
    const width = window.innerWidth;
    const x = e.clientX;

    if (x < width * 0.25) {
      onPrevious();
    } else if (x > width * 0.75) {
      onNext();
    } else {
      onClose();
    }
  };

  return (
    <div
      className="photo-viewer"
      onMouseMove={handleMouseMove}
      onClick={handleClick}
    >
      {/* =====================================================
          AMBIENT GRAIN
      ===================================================== */}

      <div className="viewer-grain" />

      {/* =====================================================
          TOP BAR
      ===================================================== */}

      <div className="viewer-top">
        <div className="viewer-brand">
          <span>NIPPON NITYA</span>
          <i />
          <small>VISUAL STORYTELLER</small>
        </div>

        <div className="viewer-counter">
          {photo.number} /{" "}
          {String(photos.length).padStart(2, "0")}
        </div>
      </div>

      {/* =====================================================
          SIDE NAVIGATION HINTS
      ===================================================== */}

      <div className="viewer-side viewer-side-left">
        <span>←</span>
        <small>PREVIOUS</small>
      </div>

      <div className="viewer-side viewer-side-right">
        <small>NEXT</small>
        <span>→</span>
      </div>

      {/* =====================================================
          IMAGE
      ===================================================== */}

      <div className="viewer-image-wrap">
        <div className="viewer-image-frame">
          <div className="viewer-frame-number">
            <span>FRAME</span>
            <strong>{photo.number}</strong>
          </div>

          <div className="viewer-camera-data">
            <span>35MM</span>
            <span>F1.8</span>
            <span>ISO 400</span>
          </div>

          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            draggable="false"
          />

          <div className="viewer-image-corners" />
        </div>
      </div>

      {/* =====================================================
          BOTTOM INFORMATION
      ===================================================== */}

      <div className="viewer-bottom">
        <div className="viewer-caption">
          <span className="viewer-number">
            {photo.number}
          </span>

          <div>
            <h3>{photo.title}</h3>

            <p>{photo.meta}</p>
          </div>
        </div>

        <div className="viewer-camera">
          <span>CAPTURED</span>
          <strong>{photo.camera}</strong>
        </div>
      </div>

      {/* =====================================================
          CURSOR
      ===================================================== */}

      <div
        className={`viewer-cursor viewer-cursor-${cursorDirection}`}
        ref={cursorRef}
      >
        {cursorDirection === "prev" && (
          <i className="cursor-arrow cursor-arrow-left">
            ←
          </i>
        )}

        {cursorDirection === "next" && (
          <i className="cursor-arrow cursor-arrow-right">
            →
          </i>
        )}

        <span>{cursorText}</span>

        {cursorDirection === "close" && (
          <i className="cursor-cross" />
        )}
      </div>

      {/* =====================================================
          BOTTOM CENTER INSTRUCTION
      ===================================================== */}

      <div className="viewer-instruction">
        <span>ESC</span>
        <p>TO CLOSE</p>
      </div>
    </div>
  );
}

export default PhotoViewer;