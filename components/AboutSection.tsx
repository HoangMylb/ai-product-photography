export default function AboutSection() {
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="wrap split-grid">
        <div>
          <div className="section-head">
            <h2 id="about-h">Made by Nguyen Hoang My</h2>
            <p>
              I make AI product images for skincare, perfume and handbag brands. I start from your
              real photo, build the scene around it, then check every frame against your product.
            </p>
          </div>
          <ul className="rows">
            <li>
              <span className="rows__name">
                Every image is AI-generated
                <small>
                  I say so up front, and nothing on this page is passed off as a studio photograph.
                </small>
              </span>
            </li>
            <li>
              <span className="rows__name">
                Your product stays with you
                <small>You send a photo, never the product itself.</small>
              </span>
            </li>
            <li>
              <span className="rows__name">
                Orders run through Fiverr
                <small>Fiverr holds the payment until you approve the delivery.</small>
              </span>
            </li>
          </ul>
        </div>
        <figure className="portrait">
          <img
            src="/img/nguyen-hoang-my.webp"
            width={600}
            height={656}
            alt="Portrait of Nguyen Hoang My, AI product photographer, in a black polo shirt"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}
