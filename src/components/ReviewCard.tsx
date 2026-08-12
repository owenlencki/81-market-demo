import type { Review } from "../data";

export function ReviewCard({ review, featured = false }: { review: Review; featured?: boolean }) {
  return (
    <article className={`review-card${featured ? " review-card-featured" : ""}`}>
      <div className="stars" aria-label={`${review.stars} out of 5 stars`}>
        <span aria-hidden="true">★★★★★</span>
      </div>
      <blockquote>“{review.quote}”</blockquote>
      <footer>
        <strong>{review.author}</strong>
        <span>Google review · {review.age}</span>
      </footer>
    </article>
  );
}
