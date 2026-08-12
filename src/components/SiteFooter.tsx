import { ArrowUpRight } from "lucide-react";
import { business, hours } from "../data";
import { sitePath } from "../site";

const safeRel = "noopener noreferrer";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img
            src={sitePath("/images/logo-320.png")}
            alt="81 Market"
            width="320"
            height="320"
            loading="lazy"
          />
          <p>Shop a little. Sip a little. Stay awhile.</p>
        </div>

        <div>
          <h2>Come see what’s in the 81.</h2>
          <address>
            <a href={business.mapsUrl} target="_blank" rel={safeRel}>
              {business.address}
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a href={business.phoneHref}>{business.phoneDisplay}</a>
          </address>
        </div>

        <div className="footer-hours">
          <h3>Market hours</h3>
          {hours.map((row) => (
            <p key={row.days}>
              <span>{row.days}</span>
              <span>{row.time}</span>
            </p>
          ))}
          <small>Holiday hours may vary.</small>
        </div>

        <div className="footer-social">
          <h3>Follow the 81</h3>
          <a href={business.facebookUrl} target="_blank" rel={safeRel}>
            <ArrowUpRight aria-hidden="true" size={18} /> Facebook
          </a>
          <a href={business.instagramUrl} target="_blank" rel={safeRel}>
            <ArrowUpRight aria-hidden="true" size={18} /> Instagram
          </a>
        </div>
      </div>

      <div className="footer-base">
        <small>81 Market · King / Waupaca Chain O’Lakes</small>
        <small className="concept-note">
          Local concept preview by{" "}
          <a
            href="https://vaelro.co/?utm_source=client_site&utm_medium=footer_credit&utm_campaign=eight-one-market"
            target="_blank"
            rel={safeRel}
          >
            Vaelro
          </a>
          .
        </small>
      </div>
    </footer>
  );
}
