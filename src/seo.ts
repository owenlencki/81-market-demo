import { business, faqs } from "./data";
import { absoluteSiteUrl, stripSiteBase } from "./site";

export type RouteKey = "home" | "reviews";

export const routeSeo = {
  home: {
    title: "81 Market | Gifts, Gourmet Foods & Cocktails in Waupaca",
    description:
      "Discover gifts, gourmet foods, lake-day finds, specialty drinks, and a full bar at 81 Market near Waupaca's Chain O'Lakes.",
    canonical: absoluteSiteUrl("/"),
  },
  reviews: {
    title: "81 Market Reviews | Gifts & Cocktails in Waupaca, WI",
    description:
      "Read real Google reviews for 81 Market, then plan a visit for unique gifts, gourmet finds, cocktails, and friendly service in King, Wisconsin.",
    canonical: absoluteSiteUrl("/reviews/"),
  },
} as const;

const openingHoursSpecification = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Wednesday",
    opens: "10:00",
    closes: "17:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Thursday",
    opens: "10:00",
    closes: "18:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Friday", "Saturday"],
    opens: "10:00",
    closes: "17:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Sunday",
    opens: "10:00",
    closes: "15:00",
  },
];

function storeSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": absoluteSiteUrl("/#store"),
    name: business.name,
    url: absoluteSiteUrl("/"),
    telephone: "+1-920-572-4208",
    image: absoluteSiteUrl("/images/exterior-mural-1440.jpg"),
    address: {
      "@type": "PostalAddress",
      streetAddress: "N2728 County Rd QQ",
      addressLocality: "Waupaca",
      addressRegion: "WI",
      postalCode: "54981",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 44.3386682,
      longitude: -89.1403615,
    },
    hasMap: business.mapsUrl,
    sameAs: [business.officialUrl, business.facebookUrl, business.instagramUrl],
    areaServed: {
      "@type": "Place",
      name: "Waupaca Chain O'Lakes, Wisconsin",
    },
    openingHoursSpecification,
  };
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export function schemasForRoute(route: RouteKey) {
  return route === "home"
    ? [storeSchema(), faqSchema]
    : [storeSchema()];
}

export function routeFromPath(pathname: string): RouteKey {
  return stripSiteBase(pathname).replace(/\/+$/, "") === "/reviews"
    ? "reviews"
    : "home";
}
