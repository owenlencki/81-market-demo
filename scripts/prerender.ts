import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderRoute } from "../src/entry-server";
import { routeSeo, schemasForRoute, type RouteKey } from "../src/seo";
import { absoluteSiteUrl, sitePath } from "../src/site";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(projectRoot, "dist");

function escapeAttribute(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function serializeSchema(value: unknown) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function imageSrcSet(stem: string, widths: number[]) {
  return widths
    .map((width) => `${sitePath(`/images/${stem}-${width}.avif`)} ${width}w`)
    .join(", ");
}

function buildHead(route: RouteKey) {
  const seo = routeSeo[route];
  const routeLabel = route === "home" ? "Home" : "Reviews";
  const shareImage = absoluteSiteUrl("/images/exterior-mural-1440.jpg");
  const heroPreloads = route === "home"
    ? `<link rel="preload" as="image" href="${sitePath("/images/exterior-mural-mobile-480.avif")}" imagesrcset="${imageSrcSet("exterior-mural-mobile", [480, 720, 864])}" imagesizes="100vw" type="image/avif" media="(max-width: 759px)" fetchpriority="high" />
    <link rel="preload" as="image" href="${sitePath("/images/exterior-mural-960.avif")}" imagesrcset="${imageSrcSet("exterior-mural", [960, 1440, 1920])}" imagesizes="100vw" type="image/avif" media="(min-width: 760px)" fetchpriority="high" />`
    : "";
  const schemas = schemasForRoute(route)
    .map((schema) => `<script type="application/ld+json">${serializeSchema(schema)}</script>`)
    .join("\n    ");

  return `<title>${escapeAttribute(seo.title)}</title>
    <meta name="description" content="${escapeAttribute(seo.description)}" />
    <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
    <link rel="canonical" href="${escapeAttribute(seo.canonical)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="81 Market" />
    <meta property="og:title" content="${escapeAttribute(seo.title)}" />
    <meta property="og:description" content="${escapeAttribute(seo.description)}" />
    <meta property="og:url" content="${escapeAttribute(seo.canonical)}" />
    <meta property="og:image" content="${escapeAttribute(shareImage)}" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttribute(seo.title)}" />
    <meta name="twitter:description" content="${escapeAttribute(seo.description)}" />
    <meta name="twitter:image" content="${escapeAttribute(shareImage)}" />
    <meta name="application-name" content="81 Market — ${routeLabel}" />
    ${heroPreloads}
    ${schemas}`;
}

function buildDocument(template: string, pathname: string, route: RouteKey) {
  const markup = renderRoute(pathname);
  const rootPattern = /<div id="root"><\/div>/;
  const headPattern = /<meta id="prerender-head" name="application-name" content="81 Market"\s*\/?>/;

  if (!rootPattern.test(template)) throw new Error("The Vite output is missing the empty root marker.");
  if (!headPattern.test(template)) throw new Error("The Vite output is missing the head marker.");

  return template
    .replace(headPattern, buildHead(route))
    .replace(rootPattern, `<div id="root" data-route="${route}">${markup}</div>`);
}

const template = await readFile(path.join(distDir, "index.html"), "utf8");
const pages = [
  {
    pathname: sitePath("/"),
    route: "home" as const,
    output: path.join(distDir, "index.html"),
  },
  {
    pathname: sitePath("/reviews/"),
    route: "reviews" as const,
    output: path.join(distDir, "reviews", "index.html"),
  },
];

for (const page of pages) {
  await mkdir(path.dirname(page.output), { recursive: true });
  await writeFile(page.output, buildDocument(template, page.pathname, page.route), "utf8");
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${absoluteSiteUrl("/")}</loc>
    <lastmod>2026-08-11</lastmod>
  </url>
  <url>
    <loc>${absoluteSiteUrl("/reviews/")}</loc>
    <lastmod>2026-08-11</lastmod>
  </url>
</urlset>
`;

const robots = `User-agent: *
Allow: /

# Concept preview. Route-level noindex metadata is authoritative.
Sitemap: ${absoluteSiteUrl("/sitemap.xml")}
`;

await Promise.all([
  writeFile(path.join(distDir, "sitemap.xml"), sitemap, "utf8"),
  writeFile(path.join(distDir, "robots.txt"), robots, "utf8"),
]);

console.log(
  `Prerendered ${sitePath("/")} and ${sitePath("/reviews/")} with route-specific content and metadata.`,
);
