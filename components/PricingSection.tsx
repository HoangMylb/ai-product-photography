"use client";

import { useState } from "react";

const GIGS = [
  {
    value: "skincare",
    label: "Skincare",
    url: "https://www.fiverr.com/nguyenmylb85/create-realistic-ai-skincare-product-photos-for-your-beauty-brand",
    imgSrc: "/img/truskin-serum-before.webp",
    imgWidth: 240,
    imgHeight: 439,
  },
  {
    value: "perfume",
    label: "Perfume",
    url: "https://www.fiverr.com/nguyenmylb85/create-luxury-ai-perfume-product-photos-for-your-fragrance-brand",
    imgSrc: "/img/santal-33-before.webp",
    imgWidth: 120,
    imgHeight: 220,
  },
  {
    value: "handbag",
    label: "Handbags",
    url: "https://www.fiverr.com/nguyenmylb85/create-luxury-ai-handbag-product-photos-for-your-fashion-brand",
    imgSrc: "/img/mini-chance-before.webp",
    imgWidth: 120,
    imgHeight: 161,
  },
] as const;

export default function PricingSection() {
  const [selectedValue, setSelectedValue] = useState<(typeof GIGS)[number]["value"]>("skincare");
  const selectedGig = GIGS.find((g) => g.value === selectedValue) ?? GIGS[0];

  return (
    <section className="section" id="pricing" aria-labelledby="pricing-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="pricing-h">Prices for every product type</h2>
          <p>
            The same three packages on all three gigs. Pick your product, then a package: each
            button opens that gig on Fiverr.
          </p>
        </div>
        <fieldset className="gig-pick">
          <legend>Your product</legend>
          {GIGS.map((gig) => (
            <label key={gig.value}>
              <input
                type="radio"
                name="gig"
                value={gig.value}
                checked={selectedValue === gig.value}
                onChange={() => setSelectedValue(gig.value)}
              />
              <img
                src={gig.imgSrc}
                width={gig.imgWidth}
                height={gig.imgHeight}
                alt=""
                loading="lazy"
              />
              {gig.label}
            </label>
          ))}
          <span className="gig-note" aria-live="polite">
            The buttons open the {selectedGig.value} gig on Fiverr.
          </span>
        </fieldset>
        <div className="cards-3">
          <article className="card--plan">
            <div className="plan-top">
              <h3>Basic</h3>
            </div>
            <p className="gig-note">A first set for one product</p>
            <p className="price">
              <span className="t-stat">$15</span>
            </p>
            <a
              className="btn btn--secondary"
              href={selectedGig.url}
              target="_blank"
              rel="noopener"
            >
              Order Basic on Fiverr
            </a>
            <ul className="checks">
              <li>5 AI product images</li>
              <li>Scenes and props matched to your product</li>
              <li>High resolution, ready to post</li>
              <li>Delivery in 2 days</li>
            </ul>
          </article>
          <article className="card--plan is-featured">
            <div className="plan-top">
              <h3>Standard</h3>
              <span className="badge">Most popular</span>
            </div>
            <p className="gig-note">A full listing and social set</p>
            <p className="price">
              <span className="t-stat">$45</span>
            </p>
            <a
              className="btn btn--primary"
              href={selectedGig.url}
              target="_blank"
              rel="noopener"
            >
              Order Standard on Fiverr
            </a>
            <ul className="checks">
              <li>10 AI product images</li>
              <li>Several distinct moods</li>
              <li>High resolution, ready to post</li>
              <li>Delivery in 3 days</li>
            </ul>
          </article>
          <article className="card--plan">
            <div className="plan-top">
              <h3>Premium</h3>
            </div>
            <p className="gig-note">A full campaign set</p>
            <p className="price">
              <span className="t-stat">$95</span>
            </p>
            <a
              className="btn btn--secondary"
              href={selectedGig.url}
              target="_blank"
              rel="noopener"
            >
              Order Premium on Fiverr
            </a>
            <ul className="checks">
              <li>15 AI product images</li>
              <li>The widest range of concepts</li>
              <li>A seasonal concept, such as a holiday</li>
              <li>Delivery in 5 days</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
