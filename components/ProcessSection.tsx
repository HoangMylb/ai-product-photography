export default function ProcessSection() {
  return (
    <section className="section" id="process" aria-labelledby="process-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="process-h">Your image set in 3 steps</h2>
        </div>
        <ol className="process-steps">
          <li className="process-step">
            <span className="process-step__num">01</span>
            <h3>Send one product photo</h3>
            <p>
              A phone photo or a supplier packshot, front view. The product stays on your shelf.
            </p>
            <figure className="process-step__visual">
              <img
                src="/img/step-1-phone-snapshot-480.webp"
                srcSet="/img/step-1-phone-snapshot-480.webp 480w, /img/step-1-phone-snapshot.webp 960w"
                sizes="(max-width: 1023px) 90vw, 380px"
                alt="A phone snapshot of a burgundy handbag held in a shop, the kind of photo a client sends"
                width={960}
                height={720}
                loading="lazy"
              />
            </figure>
          </li>
          <li className="process-step">
            <span className="process-step__num">02</span>
            <h3>Choose the moods for your photos</h3>
            <p>
              Warm autumn, dark night or soft morning. Point at a set on this page, or I match your
              brand.
            </p>
            <div className="process-step__moods">
              <img
                src="/img/step-2-mood-timeless-elegance.jpg"
                alt="Charles and Keith Mini Chance handbag in a marble table timeless elegance mood"
                loading="lazy"
              />
              <img
                src="/img/step-2-mood-autumn-wineberry.jpg"
                alt="Charles and Keith Mini Chance handbag in a warm autumn mood"
                loading="lazy"
              />
              <img
                src="/img/step-2-mood-rose-garden.jpg"
                alt="Charles and Keith Mini Chance handbag in a pink rose garden mood"
                loading="lazy"
              />
            </div>
          </li>
          <li className="process-step">
            <span className="process-step__num">03</span>
            <h3>Get your finished photos</h3>
            <p>
              High-resolution vertical images, the product true to your photo, delivered on Fiverr.
            </p>
            <figure className="process-step__visual process-step__visual--poster">
              <img
                src="/img/step-2-mood-autumn-wineberry.jpg"
                alt="Finished campaign poster of the burgundy Charles and Keith Mini Chance handbag in warm autumn light"
                loading="lazy"
              />
            </figure>
          </li>
        </ol>
      </div>
    </section>
  );
}
