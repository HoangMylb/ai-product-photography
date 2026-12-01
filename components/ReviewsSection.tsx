interface ReviewItem {
  author: string;
  initial: string;
  country: string;
  rating: string;
  stars: string;
  date: string;
  featured?: boolean;
  text: string;
}

const REVIEWS: ReviewItem[] = [
  {
    author: "tristan389",
    initial: "T",
    country: "United States",
    rating: "5",
    stars: "★★★★★",
    date: "3 weeks ago",
    featured: true,
    text: "Hoang My was a great find for our images. His scenes feel true to life and lived-in rather than AI-generated, which is exactly what we needed brand where the photos have to feel like real experiences. His lighting stands out in particular: winter sun across a desk, porch-lantern glow at dusk, warm evening light around a bar cart. Each scene carries its own mood. He takes feedback well. He also offered several composition options per scene, which made it easy to pick a direction and give targeted notes. Our briefs are detailed, with specific packaging, settings, and layout requirements, and he worked through them carefully. Highly recommend Hoang My for realistic lifestyle and product imagery. We look forward to working with him again.",
  },
  {
    author: "dophoto60",
    initial: "D",
    country: "United States",
    rating: "4.3",
    stars: "★★★★☆",
    date: "6 days ago",
    text: "Hoang My was professional and did solidly good work, delivering the job a little faster than he originally promised. We had a little lack of clarity in communicating specific requests, but it all worked out quite well.",
  },
  {
    author: "charlesnordeen",
    initial: "C",
    country: "United States",
    rating: "5",
    stars: "★★★★★",
    date: "2 months ago",
    text: "A total pro. I have zero doubt that he will be the best pick you make here on Fiverr. Rock solid and great creative. Easy to work with and takes direction really well.",
  },
  {
    author: "stellabarnesart",
    initial: "S",
    country: "United Kingdom",
    rating: "5",
    stars: "★★★★★",
    date: "2 months ago",
    text: "I am extremely happy with the job I had done by Hoang My. It was exceptional and the turnaround was fast too. I would highly recommend and would definitly use him again. Plus the new Fiverr is so much easier to use. All in all, the service is without fault.",
  },
  {
    author: "Dallas Rogers",
    initial: "D",
    country: "United States",
    rating: "5",
    stars: "★★★★★",
    date: "1 week ago",
    text: "Hoang My astounded me with his ability to recover this image. On the day of, I had the client ask for an impromptu group photo; unfortunately, in my hurried timeline, the image had cut off and hidden faces. Hoang My recovered these images by reconstructing them image by image. I am so proud to deliver this image, crediting Hoang My because he saved the f*cking day! Thank you; will return FOR sure.",
  },
];

export default function ReviewsSection() {
  return (
    <section className="section" id="reviews" aria-labelledby="reviews-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="reviews-h">Client reviews</h2>
          <p>Verified feedback from buyers in the United States and United Kingdom.</p>
        </div>
        <div className="reviews-grid">
          {REVIEWS.map((review) => (
            <article
              className={`review-card${review.featured ? " review-card--featured" : ""}`}
              key={review.author}
            >
              <div className="review-card__top">
                <div className="review-card__author">
                  <span className="review-avatar" aria-hidden="true">
                    {review.initial}
                  </span>
                  <div>
                    <h3>{review.author}</h3>
                    <span className="review-country">{review.country}</span>
                  </div>
                </div>
                <div className="review-rating" aria-label={`Rated ${review.rating} out of 5`}>
                  <span className="review-stars" aria-hidden="true">
                    {review.stars}
                  </span>
                  <span className="review-score">{review.rating}</span>
                </div>
              </div>
              <p className="review-quote">{review.text}</p>
              <span className="review-time">{review.date}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
