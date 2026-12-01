export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-h">
      <img
        className="hero__bg"
        src="/img/hero-beauty-ivory.jpg"
        width={942}
        height={525}
        alt="Minimalist frosted glass skincare serum bottle, glass perfume flacon, and sculpted cream compact arranged on natural travertine blocks in warm morning light"
        fetchPriority="high"
      />
      <div className="hero__scrim" aria-hidden="true" />
      <div className="wrap hero__content">
        <div className="hero__text">
          <h1 id="hero-h">AI product photography for beauty brands</h1>
          <p className="hero__lead">
            Send one photo of your serum, perfume or handbag. You get styled campaign images with
            the label, shape and colour unchanged. 5 images from $15, ready in 2 days.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href="#pricing">
              Order on Fiverr
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M1 6h8" />
                <path d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </a>
            <a className="btn btn--secondary" href="#work">
              See before and after
            </a>
          </div>
          <p className="hero__by">By Nguyen Hoang My, AI product photographer</p>
        </div>
      </div>
    </section>
  );
}
