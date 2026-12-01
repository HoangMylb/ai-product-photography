"use client";

import { useState } from "react";

interface InteriorRoom {
  id: string;
  title: string;
  sketchSrc: string;
  renderSrc: string;
  sketchAlt: string;
  renderAlt: string;
}

const ROOMS: InteriorRoom[] = [
  {
    id: "living-room",
    title: "Living room",
    sketchSrc: "/img/interior-living-sketch.jpg",
    renderSrc: "/img/interior-living-render.jpg",
    sketchAlt:
      "Watercolour architectural sketch of a modern living room with navy accent wall, marble wall, grey sofa and brass floor lamp",
    renderAlt:
      "Photorealistic interior render of the same living room with navy accent wall, veined marble wall, grey sofa and brass floor lamp",
  },
  {
    id: "bedroom",
    title: "Bedroom",
    sketchSrc: "/img/interior-bedroom-sketch.jpg",
    renderSrc: "/img/interior-bedroom-render.jpg",
    sketchAlt:
      "Watercolour architectural sketch of a warm minimalist bedroom with concrete wall, terracotta accent, linen bedding and brass lamp",
    renderAlt:
      "Photorealistic interior render of the same bedroom with concrete wall, terracotta accent, linen bedding and brass lamp",
  },
  {
    id: "kitchen",
    title: "Kitchen & dining",
    sketchSrc: "/img/interior-kitchen-sketch.jpg",
    renderSrc: "/img/interior-kitchen-render.jpg",
    sketchAlt:
      "Watercolour architectural sketch of a kitchen and dining nook with emerald green tile backsplash, black island and rattan chairs",
    renderAlt:
      "Photorealistic interior render of the same kitchen and dining nook with emerald green tile backsplash, black island and rattan chairs",
  },
  {
    id: "bathroom",
    title: "Bathroom",
    sketchSrc: "/img/interior-bathroom-sketch.jpg",
    renderSrc: "/img/interior-bathroom-render.jpg",
    sketchAlt:
      "Watercolour architectural sketch of a luxury bathroom with black marble walls, freestanding white tub and round brass mirror",
    renderAlt:
      "Photorealistic interior render of the same luxury bathroom with black marble walls, freestanding white tub and round brass mirror",
  },
];

function BeforeAfterCard({ room }: { room: InteriorRoom }) {
  const [position, setPosition] = useState(50);

  return (
    <article className="interior-card">
      <div className="ba-slider">
        <img
          className="ba-slider__img"
          src={room.renderSrc}
          alt={room.renderAlt}
          loading="lazy"
        />
        <img
          className="ba-slider__img ba-slider__before"
          src={room.sketchSrc}
          alt={room.sketchAlt}
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          loading="lazy"
        />
        <div className="ba-slider__divider" style={{ left: `${position}%` }}>
          <span className="ba-slider__handle" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M5 4L2 8l3 4M11 4l3 4-3 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        <span className="ba-slider__tag ba-slider__tag--left">Sketch</span>
        <span className="ba-slider__tag ba-slider__tag--right">Render</span>
        <input
          className="ba-slider__range"
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label={`Compare sketch and photorealistic render for ${room.title}`}
          onChange={(e) => setPosition(Number(e.target.value))}
        />
      </div>
      <div className="interior-card__head">
        <h3>{room.title}</h3>
        <span className="interior-card__meta">Sketch → Render</span>
      </div>
    </article>
  );
}

export default function ScenesSection() {
  return (
    <section className="section" id="scenes" aria-labelledby="scenes-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="scenes-h">Interior design from sketch to realistic render</h2>
          <p>
            Four rooms turned from architectural sketches into photorealistic visuals, keeping the
            layout, furniture and materials true to the drawing.
          </p>
        </div>
        <div className="interior-grid">
          {ROOMS.map((room) => (
            <BeforeAfterCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </section>
  );
}
