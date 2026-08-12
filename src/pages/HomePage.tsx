import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Phone,
  ShoppingBag,
  Star,
  Wine,
} from "lucide-react";
import { useRef } from "react";
import { business, faqs, hours } from "../data";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { ReviewCarousel } from "../components/ReviewCarousel";
import { SiteShell } from "../components/SiteShell";
import { useRevealOrchestration } from "../hooks/useRevealOrchestration";
import { sitePath } from "../site";

const safeRel = "noopener noreferrer";

function imageSet(stem: string, widths: number[], extension: "avif" | "jpg") {
  return widths
    .map((width) => `${sitePath(`/images/${stem}-${width}.${extension}`)} ${width}w`)
    .join(", ");
}

export default function HomePage() {
  const motionRoot = useRef<HTMLElement>(null);
  useRevealOrchestration(motionRoot);

  return (
    <SiteShell headerTone="overlay">
      <main id="main-content" ref={motionRoot} className="motion-page" data-motion-page="home">
        <section
          className="hero hero-location"
          aria-labelledby="home-title"
          data-reveal-group-root="market-window"
        >
          <figure
            className="hero-media reveal-image-mask"
            data-reveal="window-image-mask"
            data-reveal-group="market-window"
            data-reveal-priority="true"
          >
            <picture>
              <source
                media="(max-width: 759px)"
                type="image/avif"
                srcSet={imageSet("exterior-mural-mobile", [480, 720, 864], "avif")}
                sizes="100vw"
              />
              <source
                media="(max-width: 759px)"
                type="image/jpeg"
                srcSet={imageSet("exterior-mural-mobile", [480, 720, 864], "jpg")}
                sizes="100vw"
              />
              <source
                type="image/avif"
                srcSet={imageSet("exterior-mural", [960, 1440, 1920], "avif")}
                sizes="100vw"
              />
              <img
                src={sitePath("/images/exterior-mural-1440.jpg")}
                srcSet={imageSet("exterior-mural", [960, 1440, 1920], "jpg")}
                sizes="100vw"
                alt="A group gathered outside 81 Market beneath its white Chain O’Lakes mural"
                width="1920"
                height="1080"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
            <figcaption>Outside the 81 · Chain O’Lakes mural</figcaption>
          </figure>

          <div className="hero-scrim" aria-hidden="true" />
          <div
            className="hero-window-frame reveal-window-traces"
            aria-hidden="true"
            data-reveal="window-traces"
            data-reveal-group="market-window"
            data-reveal-priority="true"
          >
            <span className="frame-line frame-line-top" />
            <span className="frame-line frame-line-right" />
            <span className="frame-line frame-line-bottom" />
            <span className="frame-line frame-line-left" />
            <span className="frame-mark">The 81 · 54981</span>
          </div>

          <div
            className="hero-copy shell reveal-window-copy"
            data-reveal="window-copy"
            data-reveal-group="market-window"
            data-reveal-priority="true"
          >
            <span className="hero-eyebrow">King, Wisconsin · Shop + sip</span>
            <h1 id="home-title">Sip, shop &amp; discover something new in King.</h1>
            <p>
              Specialty gifts, gourmet foods, lake-day finds and a full bar—together near the
              Chain O’Lakes.
            </p>
            <div className="hero-actions">
              <a
                className="button button-light"
                href={business.mapsUrl}
                target="_blank"
                rel={safeRel}
              >
                Get directions <ArrowRight aria-hidden="true" />
              </a>
              <a className="hero-call" href={business.phoneHref}>
                <Phone aria-hidden="true" /> Call the market
              </a>
            </div>
            <a className="hero-trust" href={sitePath("/reviews/")}>
              <span className="stars" aria-hidden="true">★★★★★</span>
              <strong>4.8</strong>
              <span>from 31 Google reviews</span>
            </a>
          </div>
        </section>

        <div data-reveal-group-root="market-ribbon">
          <div
            className="category-ribbon"
            aria-label="81 Market highlights"
            data-reveal="market-ribbon"
            data-reveal-group="market-ribbon"
          >
            <span>Gourmet pantry</span><i aria-hidden="true" />
            <span>Gifts with character</span><i aria-hidden="true" />
            <span>Lake-day essentials</span><i aria-hidden="true" />
            <span>Full bar + patio</span>
          </div>
        </div>

        <section
          className="shop-section shell"
          id="shop"
          aria-labelledby="shop-title"
          data-reveal-group-root="shop-products"
        >
          <div
            className="section-heading split-heading reveal-shop-panel"
            data-reveal="shop-intro-panel"
            data-reveal-group="shop-products"
          >
            <div>
              <span className="section-number">01 / Shop</span>
              <h2 id="shop-title">Come for one thing. Leave with a story.</h2>
            </div>
            <p>
              Pantry staples with personality, gifts that don’t feel expected, and the pieces
              that make a lake weekend feel like a lake weekend.
            </p>
          </div>

          <div className="collection-grid">
            <article
              className="collection collection-pantry reveal-product-moment"
              data-reveal-group-root="shop-pantry"
              data-reveal="shop-product-moment"
              data-reveal-group="shop-pantry"
              data-reveal-order="1"
            >
              <ResponsiveImage
                stem="gift-basket"
                widths={[640, 960]}
                sizes="(max-width: 760px) 100vw, 55vw"
                alt="An 81 Market gourmet gift basket with olive oil, pasta, dip, and sauce"
                width={960}
                height={540}
                className="reveal-image-mask"
                reveal="shop-image-mask"
                revealGroup="shop-pantry"
                revealOrder={1}
              />
              <div className="collection-copy">
                <span>Pantry shelf</span>
                <h3>Pour, pair, pass it around.</h3>
                <p>Olive oils, balsamics, jams, dips, pasta, snacks, and gourmet foods.</p>
              </div>
            </article>

            <article
              className="collection collection-gifts reveal-product-moment"
              data-reveal-group-root="shop-gifts"
              data-reveal="shop-product-moment"
              data-reveal-group="shop-gifts"
              data-reveal-order="2"
            >
              <ResponsiveImage
                stem="candle-display"
                widths={[640, 960, 1440]}
                sizes="(max-width: 760px) 100vw, 36vw"
                alt="Candles, books, and home goods arranged inside 81 Market"
                width={960}
                height={1280}
                className="reveal-image-mask"
                reveal="shop-image-mask"
                revealGroup="shop-gifts"
                revealOrder={2}
              />
              <div className="collection-copy">
                <span>The gift table</span>
                <h3>Find the thing they didn’t know they wanted.</h3>
                <p>Décor, books, clothing, barware, kitchen goods, and thoughtful gifts.</p>
              </div>
            </article>

            <article
              className="collection collection-decor reveal-product-moment"
              data-reveal-group-root="shop-decor"
              data-reveal="shop-product-moment"
              data-reveal-group="shop-decor"
              data-reveal-order="3"
            >
              <ResponsiveImage
                stem="lake-products"
                widths={[640, 960]}
                sizes="(max-width: 760px) 100vw, 48vw"
                alt="A playful home and dog décor display inside 81 Market"
                width={960}
                height={540}
                className="reveal-image-mask"
                reveal="shop-image-mask"
                revealGroup="shop-decor"
                revealOrder={3}
              />
              <div className="collection-copy">
                <span>Home + away</span>
                <h3>Easygoing finds, dressed up just enough.</h3>
                <p>Home accents plus beach towels, swimsuits, bags, hats, and sandals.</p>
              </div>
            </article>
          </div>
        </section>

        <section
          className="sip-section"
          id="sip"
          aria-labelledby="sip-title"
          data-reveal-group-root="sip-panel"
        >
          <div className="shell sip-grid">
            <ResponsiveImage
              stem="sip-shop"
              widths={[640, 960, 1440]}
              sizes="(max-width: 760px) 100vw, 54vw"
              alt="Adult customers enjoying drinks together inside 81 Market"
              width={1440}
              height={810}
              className="sip-photo reveal-image-mask"
              reveal="sip-image-mask"
              revealGroup="sip-panel"
              revealOrder={1}
            />
            <div
              className="sip-copy reveal-sip-panel"
              data-reveal="sip-copy-panel"
              data-reveal-group="sip-panel"
              data-reveal-order="2"
            >
              <span className="section-number">02 / Sip</span>
              <h2 id="sip-title">This is not a hurry-up kind of stop.</h2>
              <p>
                Meet a friend, browse with a cocktail or glass of wine, and take the conversation
                out to the patio. Mocktails get a mention from guests, too.
              </p>
              <ul>
                <li><Wine aria-hidden="true" /> Full bar + cocktails</li>
                <li><ShoppingBag aria-hidden="true" /> Shop while you sip</li>
                <li><CalendarDays aria-hidden="true" /> Private gathering inquiries</li>
              </ul>
              <a className="text-link" href={business.phoneHref}>
                Call the market <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <div data-reveal-group-root="local-pledge">
          <aside
            className="local-note shell reveal-local-pledge"
            aria-label="Local commitment"
            data-reveal="local-pledge"
            data-reveal-group="local-pledge"
          >
            <span>Made around here matters.</span>
            <blockquote>
              “We strive to bring you local, Wisconsin made products in every area we can.”
            </blockquote>
            <p>Supporting the 81 reaches other local makers and businesses, too.</p>
          </aside>
        </div>

        <section
          className="reviews-section shell"
          aria-labelledby="reviews-title"
          data-reveal-group-root="talk-of-the-lakes"
        >
          <div
            className="section-heading review-heading reveal-review-proof-heading"
            data-reveal="talk-heading"
            data-reveal-group="talk-of-the-lakes"
            data-reveal-order="1"
          >
            <div>
              <span className="section-number">03 / Talk of the Lakes</span>
              <h2 id="reviews-title">People remember how the 81 feels.</h2>
            </div>
            <div
              className="rating-lockup reveal-review-proof-rating"
              data-reveal="talk-rating"
              data-reveal-group="talk-of-the-lakes"
              data-reveal-order="2"
            >
              <strong>4.8</strong>
              <div>
                <span className="stars" aria-label="4.8 out of 5 stars">★★★★★</span>
                <small>31 Google reviews · Aug. 11, 2026</small>
              </div>
            </div>
          </div>
          <div
            className="reveal-review-proof-carousel"
            data-reveal="talk-review-carousel"
            data-reveal-group="talk-of-the-lakes"
            data-reveal-order="3"
          >
            <ReviewCarousel />
          </div>
          <a
            className="text-link reviews-link"
            href={sitePath("/reviews/")}
            data-reveal="talk-review-link"
            data-reveal-group="talk-of-the-lakes"
            data-reveal-order="4"
          >
            Read all featured reviews <ArrowRight aria-hidden="true" />
          </a>
        </section>

        <section
          className="visit-section"
          id="visit"
          aria-labelledby="visit-title"
          data-reveal-group-root="visit-market"
        >
          <div className="shell visit-grid">
            <div
              className="visit-intro reveal-visit-intro"
              data-reveal="visit-intro"
              data-reveal-group="visit-market"
            >
              <span className="section-number">04 / Visit</span>
              <h2 id="visit-title">Make a stop in King.</h2>
              <p>
                Find 81 Market near the Waupaca Chain O’Lakes. Come ready to browse; give yourself
                enough time to stay for a sip.
              </p>
              <a
                className="button button-primary"
                href={business.mapsUrl}
                target="_blank"
                rel={safeRel}
              >
                <MapPin aria-hidden="true" /> Open directions
              </a>
            </div>

            <div
              className="visit-details reveal-visit-details"
              data-reveal="visit-details"
              data-reveal-group="visit-market"
            >
              <div className="visit-block">
                <MapPin aria-hidden="true" />
                <div>
                  <h3>81 Market</h3>
                  <address>{business.address}</address>
                  <a href={business.phoneHref}>{business.phoneDisplay}</a>
                </div>
              </div>
              <div className="visit-block hours-block">
                <Clock3 aria-hidden="true" />
                <div>
                  <h3>Market hours</h3>
                  {hours.map((row) => (
                    <p key={row.days}><span>{row.days}</span><strong>{row.time}</strong></p>
                  ))}
                  <small>Holiday hours may vary. Call ahead for a special trip.</small>
                </div>
              </div>
              <div className="visit-block">
                <CalendarDays aria-hidden="true" />
                <div>
                  <h3>Planning something small?</h3>
                  <p>Ask about showers, private gatherings, and intimate events.</p>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="faq-section shell"
          aria-labelledby="faq-title"
          data-reveal-group-root="visit-faq"
        >
          <div
            className="section-heading split-heading reveal-faq-heading"
            data-reveal="faq-heading"
            data-reveal-group="visit-faq"
          >
            <div>
              <span className="section-number">05 / Good to know</span>
              <h2 id="faq-title">Before you head over.</h2>
            </div>
            <p>Quick answers for an easy visit, a thoughtful gift run, or a little time at the bar.</p>
          </div>
          <div
            className="faq-list reveal-faq-list"
            data-reveal="faq-list"
            data-reveal-group="visit-faq"
          >
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <div data-reveal-group-root="closing-invitation">
          <section
            className="closing-cta shell reveal-closing-invitation"
            aria-labelledby="closing-title"
            data-reveal="closing-invitation"
            data-reveal-group="closing-invitation"
          >
            <Star aria-hidden="true" />
            <h2 id="closing-title">Your next favorite find may be one turn off the lake.</h2>
            <div>
              <a
                className="button button-primary"
                href={business.mapsUrl}
                target="_blank"
                rel={safeRel}
              >
                Plan your stop <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="button button-secondary" href={business.phoneHref}>
                <Phone aria-hidden="true" /> Call {business.phoneDisplay}
              </a>
            </div>
          </section>
        </div>
      </main>
    </SiteShell>
  );
}
