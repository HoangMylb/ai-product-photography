export default function StorySection() {
  return (
    <section className="section" id="story" aria-labelledby="story-h">
      <div className="wrap split-grid">
        <div>
          <div className="section-head">
            <h2 id="story-h">Product photos without a studio day</h2>
            <p>Small beauty brands often have a good product and only a phone photo of it.</p>
          </div>
          <ul className="rows">
            <li>
              <span className="rows__name">
                The problem
                <small>
                  A snapshot or a white supplier packshot looks unfinished next to big brands, and a
                  studio shoot means shipping the product.
                </small>
              </span>
            </li>
            <li>
              <span className="rows__name">
                What I do
                <small>
                  I keep your real product photo and build the scene around it: surface, props,
                  light and mood.
                </small>
              </span>
            </li>
            <li>
              <span className="rows__name">
                What you get
                <small>
                  Vertical images sized for listings, Instagram, Pinterest and ads, with your
                  product exactly as it is.
                </small>
              </span>
            </li>
          </ul>
        </div>
        <figure className="develop">
          <img
            src="/img/ysl-make-me-blush.jpg"
            alt="AI product photo of an open pink YSL Make Me Blush compact among pink roses and a makeup brush on marble"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}
