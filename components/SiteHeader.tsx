"use client";

import { useState } from "react";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`nav${menuOpen ? " is-open" : ""}`}>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo" href="#top" onClick={closeMenu}>
          <span className="mark" aria-hidden="true" />
          Nguyen Hoang My
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="#work" onClick={closeMenu}>
              Work{" "}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M3 4.5l3 3 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col">
                  <p className="t-label">Before and after</p>
                  <a href="#case-skincare" onClick={closeMenu}>
                    Skincare<span>A serum packshot, restyled</span>
                  </a>
                  <a href="#case-perfume" onClick={closeMenu}>
                    Perfume<span>One bottle, warm autumn</span>
                  </a>
                  <a href="#case-handbag" onClick={closeMenu}>
                    Handbags<span>A shop snapshot, restyled</span>
                  </a>
                </div>
                <div className="menu-col">
                  <p className="t-label">Sets</p>
                  <a href="#scenes" onClick={closeMenu}>
                    Interior renders<span>Sketch to realistic render</span>
                  </a>
                  <a href="#process" onClick={closeMenu}>
                    Process<span>Three steps to your set</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#process" onClick={closeMenu}>
              Process
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#pricing" onClick={closeMenu}>
              Prices
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#about" onClick={closeMenu}>
              About
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#faq" onClick={closeMenu}>
              Questions
            </a>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="#pricing">
            Order on Fiverr
          </a>
        </div>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M4 4l10 10M14 4L4 14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M2 5h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
