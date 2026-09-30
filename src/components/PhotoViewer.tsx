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

function PhotoViewer({ activePhoto, onClose, onNext, onPrevious }: PhotoViewerProps) {
  const photo = photos[activePhoto];
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState("CLOSE");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNext, onPrevious]);

  const handleMouseMove = (e: MouseEvent) => {
    if (!cursorRef.current) return;
    
    gsap.to(cursorRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.15,
      ease: "power2.out"
    });

    const width = window.innerWidth;
    const x = e.clientX;
    
    if (x < width * 0.25) {
      setCursorText("PREV");
    } else if (x > width * 0.75) {
      setCursorText("NEXT");
    } else {
      setCursorText("CLOSE");
    }
  };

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
    <div className="photo-viewer" onMouseMove={handleMouseMove} onClick={handleClick}>
      <div className="viewer-cursor" ref={cursorRef}>
        <span>{cursorText}</span>
      </div>

      <div className="viewer-top">
        <span>NIPPON NITYA</span>
        <span>{photo.number} / {photos.length}</span>
      </div>

      <div className="viewer-image-wrap">
        <div className="viewer-image-frame">
          <img key={photo.src} src={photo.src} alt={photo.alt} draggable="false" />
        </div>
      </div>

      <div className="viewer-bottom">
        <div>
          <span className="viewer-number">{photo.number}</span>
          <h3>{photo.title}</h3>
          <p>{photo.meta}</p>
        </div>
        <span className="viewer-camera">{photo.camera}</span>
      </div>
    </div>
  );
}

export default PhotoViewer;