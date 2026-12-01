"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Are these product photos AI-generated?",
    a: "Yes. Every image on this page and every delivery is AI-generated. Your real product photo is the starting point; the scene, light and props around it are made with AI.",
  },
  {
    q: "Do I need to ship my product?",
    a: "No. You send one clear digital photo through Fiverr. A phone photo or a supplier packshot works.",
  },
  {
    q: "Will my product still look like my product?",
    a: "Yes. The shape, colour, label and details stay true to your photo. Only the background, surface, props and light change.",
  },
  {
    q: "What do you need for my product photos?",
    a: "One clear, front-facing photo and a note on the mood you want: warm, dark, minimal or seasonal.",
  },
  {
    q: "Can you make a seasonal set?",
    a: "Yes. A seasonal concept, such as Christmas or Valentine's Day, is part of the Premium package.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="wrap split-grid">
        <div>
          <div className="section-head">
            <h2 id="faq-h">Questions before you order</h2>
            <p>Anything else, ask me in a Fiverr message before you order.</p>
            <div className="close-person">
              <img
                src="/img/nguyen-hoang-my-avatar.webp"
                width={160}
                height={160}
                alt="Nguyen Hoang My"
                loading="lazy"
              />
              <span>Nguyen Hoang My, AI product photographer</span>
            </div>
          </div>
        </div>
        <div className="faq">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div className="faq__item" key={item.q}>
                <h3>
                  <button
                    type="button"
                    className="faq__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq__icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div className="faq__panel" id={panelId}>
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
