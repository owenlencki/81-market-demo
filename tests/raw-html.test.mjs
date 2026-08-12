import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const nap = "N2728 County Rd QQ, Waupaca, WI 54981";

function normalizeBase(value = "/") {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "/") return "/";
  return `/${trimmed.replace(/^\/+|\/+$/g, "")}/`;
}

const siteBase = normalizeBase(process.env.SITE_BASE);
const siteOrigin = (process.env.SITE_ORIGIN ?? "http://localhost:4174").replace(/\/+$/, "");
const expectedSiteUrl = `${siteOrigin}${siteBase === "/" ? "" : siteBase.slice(0, -1)}`;
const siteUrl = (process.env.SITE_URL ?? expectedSiteUrl).replace(/\/+$/, "");
const homeCanonical = `${siteUrl}/`;
const reviewsCanonical = new URL("reviews/", homeCanonical).href;
const shareImage = new URL("images/exterior-mural-1440.jpg", homeCanonical).href;

function internalPath(relativePath = "") {
  return `${siteBase}${relativePath.replace(/^\/+/, "")}`;
}

async function readPage(route) {
  return readFile(new URL(`../dist/${route}`, import.meta.url), "utf8");
}

function jsonLdSchemas(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
    (match) => JSON.parse(match[1]),
  );
}

function assertMetadataAndStoreSchema(html, canonical) {
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
  assert.ok(html.includes(`property="og:url" content="${canonical}"`));
  assert.ok(html.includes(`property="og:image" content="${shareImage}"`));
  assert.ok(html.includes(`name="twitter:image" content="${shareImage}"`));
  assert.match(html, /name="robots" content="noindex, nofollow, noarchive, nosnippet"/);

  const schemas = jsonLdSchemas(html);
  const store = schemas.find((schema) => schema["@type"] === "Store");
  assert.ok(store, "Expected a Store JSON-LD object.");
  assert.equal(store["@id"], `${homeCanonical}#store`);
  assert.equal(store.url, homeCanonical);
  assert.equal(store.image, shareImage);
  assert.doesNotMatch(JSON.stringify(schemas), /"aggregateRating"/);
  assert.doesNotMatch(JSON.stringify(schemas), /"@type":"Review"/);
  return schemas;
}

test("homepage ships base-aware, meaningful raw HTML", async () => {
  assert.equal(siteUrl, expectedSiteUrl, "SITE_URL must equal SITE_ORIGIN + SITE_BASE.");
  const html = await readPage("index.html");

  assert.match(html, /<h1[^>]*>Sip, shop &amp; discover something new in King\.<\/h1>/);
  assert.ok(html.includes("Specialty gifts, gourmet foods, lake-day finds"));
  assert.ok(html.includes(nap));
  assert.ok(html.includes("What a fun store!"));
  assert.match(html, /<title>81 Market \| Gifts, Gourmet Foods &amp; Cocktails in Waupaca<\/title>/);
  assert.match(html, /name="description"/);

  const schemas = assertMetadataAndStoreSchema(html, homeCanonical);
  assert.deepEqual(
    schemas.map((schema) => schema["@type"]),
    ["Store", "FAQPage"],
  );

  const mobileAvif = [480, 720, 864]
    .map((width) => `${internalPath(`images/exterior-mural-mobile-${width}.avif`)} ${width}w`)
    .join(", ");
  const desktopAvif = [960, 1440, 1920]
    .map((width) => `${internalPath(`images/exterior-mural-${width}.avif`)} ${width}w`)
    .join(", ");
  const preloadTags = [...html.matchAll(/<link\b[^>]*>/g)]
    .map((match) => match[0])
    .filter((tag) => tag.includes('rel="preload"'));
  const mobilePreload = preloadTags.find((tag) =>
    tag.includes(`href="${internalPath("images/exterior-mural-mobile-480.avif")}"`),
  );
  const desktopPreload = preloadTags.find((tag) =>
    tag.includes(`href="${internalPath("images/exterior-mural-960.avif")}"`),
  );
  assert.ok(mobilePreload, "Expected a base-aware mobile hero preload.");
  assert.ok(desktopPreload, "Expected a base-aware desktop hero preload.");
  assert.ok(mobilePreload.includes(`imagesrcset="${mobileAvif}"`));
  assert.ok(mobilePreload.includes('imagesizes="100vw"'));
  assert.ok(mobilePreload.includes('media="(max-width: 759px)"'));
  assert.ok(desktopPreload.includes(`imagesrcset="${desktopAvif}"`));
  assert.ok(desktopPreload.includes('imagesizes="100vw"'));
  assert.ok(desktopPreload.includes('media="(min-width: 760px)"'));

  assert.ok(html.includes(`src="${internalPath("images/exterior-mural-1440.jpg")}"`));
  assert.ok(html.includes(`href="${internalPath("reviews/")}"`));
  assert.match(html, /<div id="root" data-route="home">/);
  assert.ok(html.includes('alt="A group gathered outside 81 Market beneath its white Chain O’Lakes mural"'));
  assert.equal(html.split("03 / Talk of the Lakes").length - 1, 1);
  assert.doesNotMatch(html, /Word around the lakes/i);
  assert.doesNotMatch(html, /scontent\.[^"']+/);
  assert.doesNotMatch(html, /<div id="root"[^>]*><\/div>/);
});

test("reviews route ships base-aware review-specific raw HTML", async () => {
  const html = await readPage("reviews/index.html");

  assert.match(html, /<h1[^>]*>The kind of place people tell friends about\.<\/h1>/);
  assert.ok(html.includes("31 Google reviews"));
  assert.ok(html.includes(nap));
  assert.ok(html.includes("This shop is a gem."));
  assert.ok(html.includes("Leave a Google review"));
  assert.match(html, /<title>81 Market Reviews \| Gifts &amp; Cocktails in Waupaca, WI<\/title>/);

  const schemas = assertMetadataAndStoreSchema(html, reviewsCanonical);
  assert.deepEqual(
    schemas.map((schema) => schema["@type"]),
    ["Store"],
  );

  assert.ok(html.includes(`href="${internalPath("reviews/")}"`));
  assert.ok(html.includes(`href="${internalPath()}"`));
  assert.match(html, /<div id="root" data-route="reviews">/);
  assert.doesNotMatch(html, /rel="preload"[^>]+exterior-mural/);
  assert.doesNotMatch(html, /scontent\.[^"']+/);
  assert.doesNotMatch(html, /"@type":"FAQPage"/);
  assert.doesNotMatch(html, /03 \/ Talk of the Lakes/);
  assert.doesNotMatch(html, /<div id="root"[^>]*><\/div>/);
});
