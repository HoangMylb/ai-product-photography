export default function SiteFooter() {
  return (
    <>
      <footer className="footer--dark" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta">
            <div>
              <h2 id="close-h">Your first product set in 2 days</h2>
              <p>Basic: 5 images from $15, ordered and paid through Fiverr.</p>
            </div>
            <a className="btn btn--primary btn--xl" href="#pricing">
              Order on Fiverr
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M1 6h8" />
                <path d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </a>
          </div>
          <div className="closing__links">
            <div className="footer-grid">
              <div>
                <a className="nav__logo footer__mark" href="#top">
                  <span className="mark" aria-hidden="true" />
                  Nguyen Hoang My
                </a>
                <p className="footer__lede">AI product photos for beauty and fashion brands.</p>
              </div>
              <div className="footer__col">
                <h3>Work</h3>
                <ul>
                  <li>
                    <a href="#work">Before and after</a>
                  </li>
                  <li>
                    <a href="#scenes">Interior renders</a>
                  </li>
                </ul>
              </div>
              <div className="footer__col">
                <h3>Process</h3>
                <ul>
                  <li>
                    <a href="#process">Three steps</a>
                  </li>
                  <li>
                    <a href="#about">About</a>
                  </li>
                </ul>
              </div>
              <div className="footer__col">
                <h3>Prices</h3>
                <ul>
                  <li>
                    <a href="#pricing">Packages</a>
                  </li>
                  <li>
                    <a href="#faq">Questions</a>
                  </li>
                </ul>
              </div>
              <div className="footer__col">
                <h3>Fiverr gigs</h3>
                <ul>
                  <li>
                    <a
                      href="https://www.fiverr.com/nguyenmylb85/create-realistic-ai-skincare-product-photos-for-your-beauty-brand"
                      target="_blank"
                      rel="noopener"
                    >
                      Skincare gig
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.fiverr.com/nguyenmylb85/create-luxury-ai-perfume-product-photos-for-your-fragrance-brand"
                      target="_blank"
                      rel="noopener"
                    >
                      Perfume gig
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.fiverr.com/nguyenmylb85/create-luxury-ai-handbag-product-photos-for-your-fashion-brand"
                      target="_blank"
                      rel="noopener"
                    >
                      Handbag gig
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 Nguyen Hoang My</span>
              <span>All images are AI-generated. Brand names belong to their owners.</span>
            </div>
          </div>
        </div>
      </footer>

      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href="#pricing">
          Order on Fiverr
        </a>
      </nav>
    </>
  );
}
