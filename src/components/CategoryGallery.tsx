import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

import type { CategoryPhoto } from "../data/categoryData";

import "./CategoryGallery.css";

interface CategoryGalleryProps {
  categoryNumber: string;
  categoryTitle: string;
  photos: CategoryPhoto[];
}

function CategoryGallery({
  categoryNumber,
  categoryTitle,
  photos,
}: CategoryGalleryProps) {
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".category-header-item",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".category-photo-card",
        { opacity: 0, y: 70 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.25,
        }
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (activePhoto === null || photos.length === 0) return;

      if (event.key === "Escape") {
        setActivePhoto(null);
      }

      if (event.key === "ArrowRight") {
        setActivePhoto((current) =>
          current === null ? 0 : (current + 1) % photos.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActivePhoto((current) =>
          current === null ? 0 : (current - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhoto, photos.length]);

  return (
    <main className="category-gallery-page">
      <header className="category-gallery-header">
        <Link to="/" className="category-back-link category-header-item">
          ← BACK
        </Link>

        <div className="category-gallery-title-wrap">
          <span className="category-gallery-kicker category-header-item">
            {categoryNumber}
          </span>
          <h1 className="category-gallery-title category-header-item">
            {categoryTitle}
          </h1>
        </div>
      </header>

      <section className="category-gallery-grid" aria-label={`${categoryTitle} gallery`}>
        {photos.map((photo, index) => (
          <button
            key={`${photo.title}-${photo.number}-${index}`}
            type="button"
            className="category-photo-card"
            onClick={() => setActivePhoto(index)}
            aria-label={`Open ${photo.title}`}
          >
            <img src={photo.src} alt={photo.alt} />
            <span className="category-photo-overlay" />
            <span className="category-photo-info">
              <span className="photo-number">{photo.number}</span>
              <span className="photo-meta">{photo.meta}</span>
            </span>
          </button>
        ))}
      </section>

      {activePhoto !== null && photos[activePhoto] && (
        <div
          className="category-lightbox"
          onClick={() => setActivePhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActivePhoto(null)}
            aria-label="Close preview"
          >
            ×
          </button>

          <button
            type="button"
            className="lightbox-arrow left"
            onClick={(event) => {
              event.stopPropagation();
              setActivePhoto((current) =>
                current === null ? 0 : (current - 1 + photos.length) % photos.length
              );
            }}
            aria-label="Previous image"
          >
            ←
          </button>

          <img
            src={photos[activePhoto].src}
            alt={photos[activePhoto].alt}
            className="lightbox-image"
            onClick={(event) => event.stopPropagation()}
          />

          <div className="lightbox-caption" onClick={(event) => event.stopPropagation()}>
            <span>{photos[activePhoto].number}</span>
            <strong>{photos[activePhoto].title}</strong>
            <small>{photos[activePhoto].meta}</small>
          </div>

          <button
            type="button"
            className="lightbox-arrow right"
            onClick={(event) => {
              event.stopPropagation();
              setActivePhoto((current) =>
                current === null ? 0 : (current + 1) % photos.length
              );
            }}
            aria-label="Next image"
          >
            →
          </button>
        </div>
      )}
    </main>
  );
}

export default CategoryGallery;
