"use client";

import { useState } from "react";

type Img = { url: string; gradient: string };

export default function ItemGallery({
  images,
  title,
  badgeLabel,
  badgeClass,
}: {
  images: Img[];
  title: string;
  badgeLabel: string;
  badgeClass: string;
}) {
  const [active, setActive] = useState(0);
  const count = images.length;

  const go = (delta: number) => {
    setActive((prev) => (prev + delta + count) % count);
  };

  return (
    <div className="detail-gallery">
      <div className="detail-gallery-main" style={{ background: images[active].gradient }}>
        <img className="item-img" src={images[active].url} alt={`${title} photo ${active + 1}`} />
        <span className={`item-badge ${badgeClass}`}>{badgeLabel}</span>
        {count > 1 && (
          <>
            <button
              type="button"
              className="gallery-arrow prev"
              aria-label="Previous photo"
              onClick={() => go(-1)}
            >
              ←
            </button>
            <button
              type="button"
              className="gallery-arrow next"
              aria-label="Next photo"
              onClick={() => go(1)}
            >
              →
            </button>
            <span className="gallery-counter">
              {active + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="detail-gallery-thumbs">
          {images.map((img, i) => (
            <button
              type="button"
              key={i}
              className={`detail-thumb ${i === active ? "active" : ""}`}
              style={{ background: img.gradient }}
              aria-label={`View photo ${i + 1}`}
              onClick={() => setActive(i)}
            >
              <img className="item-img" src={img.url} alt={`${title} thumbnail ${i + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
