"use client";

import { useEffect, useState } from "react";

interface CaseItem {
  id: string;
  fullSrc: string;
  thumbSrc: string;
  srcSet: string;
  alt: string;
  title: string;
  price: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

const CASES: CaseItem[] = [
  {
    id: "case-skincare",
    fullSrc: "/img/before-after-truskin-serum.webp",
    thumbSrc: "/img/before-after-truskin-serum-640.webp",
    srcSet:
      "/img/before-after-truskin-serum-640.webp 640w, /img/before-after-truskin-serum.webp 1280w",
    alt: "Before and after: a plain TruSkin vitamin C serum packshot turned into a Glow poster with orange slices, leaves and warm sunlight",
    title: "Beauty: vitamin C serum",
    price: "From $15",
    description: "A white packshot became a warm citrus scene for a serum launch.",
    ctaLabel: "Order skincare photos",
    ctaHref:
      "https://www.fiverr.com/nguyenmylb85/create-realistic-ai-skincare-product-photos-for-your-beauty-brand",
  },
  {
    id: "case-perfume",
    fullSrc: "/img/before-after-santal-33.webp",
    thumbSrc: "/img/before-after-santal-33-640.webp",
    srcSet: "/img/before-after-santal-33-640.webp 640w, /img/before-after-santal-33.webp 1280w",
    alt: "Before and after: a plain Le Labo Santal 33 bottle turned into a warm autumn poster with maple leaves and cinnamon sticks on a wooden tray",
    title: "Fragrance: Santal 33",
    price: "From $15",
    description: "The same bottle on a woody autumn tray, label and glass unchanged.",
    ctaLabel: "Order perfume photos",
    ctaHref:
      "https://www.fiverr.com/nguyenmylb85/create-luxury-ai-perfume-product-photos-for-your-fragrance-brand",
  },
  {
    id: "case-handbag",
    fullSrc: "/img/before-after-mini-chance.webp",
    thumbSrc: "/img/before-after-mini-chance-640.webp",
    srcSet:
      "/img/before-after-mini-chance-640.webp 640w, /img/before-after-mini-chance.webp 1280w",
    alt: "Before and after: a burgundy Charles and Keith Mini Chance bag held in a shop, turned into a quiet luxury shot on a travertine block",
    title: "Handbag: Mini Chance",
    price: "From $15",
    description: "A snapshot taken in a shop became a studio shot on travertine.",
    ctaLabel: "Order handbag photos",
    ctaHref:
      "https://www.fiverr.com/nguyenmylb85/create-luxury-ai-handbag-product-photos-for-your-fashion-brand",
  },
];

export default function WorkSection() {
  const [activeCase, setActiveCase] = useState<CaseItem | null>(null);

  useEffect(() => {
    if (!activeCase) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCase(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCase]);

  return (
    <section className="section" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-h">Before and after photos</h2>
          <p>
            Each set started from the single photo on the left. Open a picture to see it full size.
          </p>
        </div>
        <div className="cards-3">
          {CASES.map((item) => (
            <article className="tile" id={item.id} key={item.id}>
              <a
                className="tile__media"
                href={item.fullSrc}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCase(item);
                }}
              >
                <img
                  src={item.thumbSrc}
                  srcSet={item.srcSet}
                  sizes="(max-width: 1023px) 100vw, 410px"
                  width={1280}
                  height={769}
                  alt={item.alt}
                  loading="lazy"
                />
              </a>
              <div className="tile__head">
                <h3>{item.title}</h3>
                <span className="tile__price">{item.price}</span>
              </div>
              <p>{item.description}</p>
              <a className="link" href={item.ctaHref} target="_blank" rel="noopener">
                {item.ctaLabel}
              </a>
            </article>
          ))}
        </div>
      </div>

      {activeCase && (
        <div
          className="work-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeCase.title}
          onClick={() => setActiveCase(null)}
        >
          <figure className="work-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="work-lightbox__close"
              aria-label="Close"
              onClick={() => setActiveCase(null)}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path
                  d="M4 4l10 10M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <img src={activeCase.fullSrc} width={1280} height={769} alt={activeCase.alt} />
          </figure>
        </div>
      )}
    </section>
  );
}
