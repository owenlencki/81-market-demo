import { ArrowRight, ArrowUpRight, MapPin, MessageSquarePlus } from "lucide-react";
import { useRef } from "react";
import { business, reviews } from "../data";
import { ReviewCard } from "../components/ReviewCard";
import { SiteShell } from "../components/SiteShell";
import { useRevealOrchestration } from "../hooks/useRevealOrchestration";
import { sitePath } from "../site";

const safeRel = "noopener noreferrer";

export default function ReviewsPage() {
  const motionRoot = useRef<HTMLElement>(null);
  useRevealOrchestration(motionRoot);

  return (
    <SiteShell>
      <main id="main-content" ref={motionRoot} className="motion-page" data-motion-page="reviews">
        <section
          className="reviews-hero shell"
          aria-labelledby="reviews-page-title"
          data-reveal-group-root="reviews-intro"
        >
          <div
            className="reveal-reviews-intro"
            data-reveal="reviews-intro-copy"
            data-reveal-group="reviews-intro"
            data-reveal-priority="true"
          >
            <span className="section-number">Google reviews</span>
            <h1 id="reviews-page-title">The kind of place people tell friends about.</h1>
            <p>
              Guests come back to the same themes: unusual finds, a warm welcome, and the pleasure
              of slowing down for a drink while they shop.
            </p>
          </div>
          <div
            className="review-summary-panel reveal-reviews-summary"
            data-reveal="reviews-rating-summary"
            data-reveal-group="reviews-intro"
            data-reveal-priority="true"
          >
            <div className="big-rating">
              <strong>4.8</strong>
              <span className="stars" aria-label="4.8 out of 5 stars">★★★★★</span>
              <p>31 Google reviews</p>
              <small>Rating as of Aug. 11, 2026</small>
            </div>
            <a
              className="button button-primary leave-review-button"
              href={business.reviewUrl}
              target="_blank"
              rel={safeRel}
            >
              <MessageSquarePlus aria-hidden="true" /> Leave a Google review
            </a>
          </div>
        </section>

        <section
          className="review-voice-strip"
          aria-label="What guests mention"
          data-reveal-group-root="reviews-voice"
        >
          <div className="shell reveal-reviews-voice">
            <span data-reveal="reviews-voice-note" data-reveal-group="reviews-voice" data-reveal-order="1">
              Friendly, helpful people
            </span>
            <span data-reveal="reviews-voice-note" data-reveal-group="reviews-voice" data-reveal-order="2">
              Unexpected gifts + gourmet finds
            </span>
            <span data-reveal="reviews-voice-note" data-reveal-group="reviews-voice" data-reveal-order="3">
              A shop-and-sip atmosphere
            </span>
          </div>
        </section>

        <section
          className="full-reviews shell"
          aria-labelledby="featured-review-title"
          data-reveal-group-root="reviews-stories"
        >
          <div
            className="section-heading split-heading reveal-reviews-heading"
            data-reveal="reviews-stories-heading"
            data-reveal-group="reviews-stories"
          >
            <div>
              <span className="section-number">In their words</span>
              <h2 id="featured-review-title">Six visits worth sharing.</h2>
            </div>
            <p>
              These excerpts appear exactly as written by Google reviewers, including their
              original spelling and punctuation.
            </p>
          </div>
          <div
            className="review-grid reveal-reviews-grid"
            data-reveal="reviews-card-grid"
            data-reveal-group="reviews-stories"
          >
            {reviews.map((review) => (
              <ReviewCard key={review.author} review={review} />
            ))}
          </div>
          <a
            className="text-link google-source-link"
            href={business.mapsUrl}
            target="_blank"
            rel={safeRel}
            data-reveal="reviews-google-source"
            data-reveal-group="reviews-stories"
          >
            See 81 Market on Google Maps <ArrowUpRight aria-hidden="true" />
          </a>
        </section>

        <section className="review-invitation" data-reveal-group-root="reviews-invitation">
          <div className="shell review-invitation-grid">
            <div
              className="reveal-reviews-invitation-copy"
              data-reveal="reviews-invitation-copy"
              data-reveal-group="reviews-invitation"
            >
              <span className="section-number">Been to the 81?</span>
              <h2>Your visit can help someone find their next favorite stop.</h2>
            </div>
            <a
              className="button button-light leave-review-button"
              href={business.reviewUrl}
              target="_blank"
              rel={safeRel}
              data-reveal="reviews-invitation-action"
              data-reveal-group="reviews-invitation"
            >
              <MessageSquarePlus aria-hidden="true" /> Leave a Google review
            </a>
          </div>
        </section>

        <section
          className="reviews-visit shell"
          aria-labelledby="reviews-visit-title"
          data-reveal-group-root="reviews-visit"
        >
          <div
            className="reveal-reviews-visit-copy"
            data-reveal="reviews-visit-copy"
            data-reveal-group="reviews-visit"
          >
            <span className="section-number">See it for yourself</span>
            <h2 id="reviews-visit-title">Make room for a little browsing.</h2>
            <p>
              81 Market is at {business.address}. Shop gifts and gourmet finds, then stay for a
              cocktail, wine, or time on the patio.
            </p>
          </div>
          <a
            className="button button-primary"
            href={business.mapsUrl}
            target="_blank"
            rel={safeRel}
            data-reveal="reviews-visit-action"
            data-reveal-group="reviews-visit"
          >
            <MapPin aria-hidden="true" /> Get directions
          </a>
          <a
            className="text-link"
            href={sitePath("/")}
            data-reveal="reviews-return-link"
            data-reveal-group="reviews-visit"
          >
            Back to the market <ArrowRight aria-hidden="true" />
          </a>
        </section>
      </main>
    </SiteShell>
  );
}
