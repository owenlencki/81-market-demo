import "@fontsource/jost/latin-400.css";
import "@fontsource/jost/latin-500.css";
import "@fontsource/jost/latin-600.css";
import "@fontsource/literata/latin-600.css";
import "@fontsource/literata/latin-700.css";
import { createElement, StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { routeFromPath, routeSeo } from "./seo";
import "./styles.css";

function setDevMetadata(route: "home" | "reviews") {
  const placeholder = document.getElementById("prerender-head");
  if (!placeholder) return;

  const seo = routeSeo[route];
  document.title = seo.title;

  const description = document.createElement("meta");
  description.name = "description";
  description.content = seo.description;
  document.head.append(description);

  const robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex, nofollow, noarchive, nosnippet";
  document.head.append(robots);

  const canonical = document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = seo.canonical;
  document.head.append(canonical);
}

async function start() {
  const root = document.getElementById("root");
  if (!root) throw new Error("Missing #root mount element");

  const route = routeFromPath(window.location.pathname);
  const prerenderedRoute = root.dataset.route;
  if (prerenderedRoute && prerenderedRoute !== route) {
    throw new Error(
      `Prerendered route "${prerenderedRoute}" does not match browser route "${route}".`,
    );
  }
  setDevMetadata(route);
  const pageModule =
    route === "reviews"
      ? await import("./pages/ReviewsPage")
      : await import("./pages/HomePage");
  const app = createElement(StrictMode, null, createElement(pageModule.default));

  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}

void start();
