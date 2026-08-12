import { MapPin, Phone } from "lucide-react";
import { business } from "../data";

export function MobileActionBar() {
  return (
    <div className="mobile-action-bar" aria-label="Quick actions">
      <a href={business.phoneHref} className="mobile-call">
        <Phone aria-hidden="true" size={19} />
        Call
      </a>
      <a
        href={business.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-directions"
      >
        <MapPin aria-hidden="true" size={19} />
        Directions
      </a>
    </div>
  );
}
