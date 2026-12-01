"use client";

import { useState } from "react";

const STEPS = [
  {
    num: "01",
    title: "Send one product photo",
    description:
      "A phone photo or a supplier packshot, front view. The product stays on your shelf.",
    type: "single" as const,
    src: "/img/step-1-phone-snapshot-full.jpg",
    alt: "A phone snapshot of a burgundy handbag held in a shop, the kind of photo a client sends",
  },
  {
    num: "02",
    title: "Choose the moods for your photos",
    description:
      "Warm autumn, dark night or soft morning. Point at a set on this page, or I match your brand.",
    type: "moods" as const,
    moods: [
      {
        src: "/img/step-2-mood-timeless-elegance.jpg",
        alt: "Charles and Keith Mini Chance handbag in a marble table timeless elegance mood",
      },
      {
        src: "/img/step-2-mood-autumn-wineberry.jpg",
        alt: "Charles and Keith Mini Chance handbag in a warm autumn mood",
      },
      {
        src: "/img/step-2-mood-rose-garden.jpg",
        alt: "Charles and Keith Mini Chance handbag in a pink rose garden mood",
      },
    ],
  },
  {
    num: "03",
    title: "Get your finished photos",
    description:
      "High-resolution vertical images, the product true to your photo, delivered on Fiverr.",
    type: "poster" as const,
    src: "/img/step-2-mood-autumn-wineberry.jpg",
    alt: "Finished campaign poster of the burgundy Charles and Keith Mini Chance handbag in warm autumn light",
  },
];

function StepVisual({ step }: { step: (typeof STEPS)[number] }) {
  if (step.type === "moods") {
    return (
      <div className="process-stage__moods">
        {step.moods.map((mood) => (
          <img key={mood.src} src={mood.src} alt={mood.alt} loading="lazy" />
        ))}
      </div>
    );
  }

  return (
    <figure
      className={`process-stage__single${
        step.type === "poster" ? " process-stage__single--poster" : ""
      }`}
    >
      <img src={step.src} alt={step.alt} loading="lazy" />
    </figure>
  );
}

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = STEPS[activeIndex];

  return (
    <section className="section" id="process" aria-labelledby="process-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="process-h">Your image set in 3 steps</h2>
        </div>
        <div className="process-split">
          <ol className="process-list">
            {STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <li
                  key={step.num}
                  className={`process-chapter${isActive ? " is-active" : ""}`}
                >
                  <button
                    type="button"
                    className="process-chapter__btn"
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span className="process-step__num">{step.num}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </button>
                  <div className="process-chapter__mobile-visual">
                    <StepVisual step={step} />
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="process-stage" aria-live="polite">
            <StepVisual step={activeStep} />
          </div>
        </div>
      </div>
    </section>
  );
}
