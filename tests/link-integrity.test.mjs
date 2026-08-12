import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distRoot = path.join(projectRoot, "dist");

function normalizeBase(value = "/") {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "/") return "/";
  return `/${trimmed.replace(/^\/+|\/+$/g, "")}/`;
}

const siteBase = normalizeBase(process.env.SITE_BASE);
const siteOrigin = (process.env.SITE_ORIGIN ?? "http://localhost:4174").replace(/\/+$/, "");
const expectedSiteUrl = `${siteOrigin}${siteBase === "/" ? "" : siteBase.slice(0, -1)}`;
const siteUrl = (process.env.SITE_URL ?? expectedSiteUrl).replace(/\/+$/, "");
const homeUrl = `${siteUrl}/`;

function stripDeploymentBase(pathname) {
  if (siteBase === "/") return pathname.replace(/^\//, "");

  const baseWithoutTrailingSlash = siteBase.slice(0, -1);
  if (pathname === baseWithoutTrailingSlash) return "";
  assert.ok(
    pathname.startsWith(siteBase),
    `Same-origin URL escaped SITE_BASE ${siteBase}: ${pathname}`,
  );
  return pathname.slice(siteBase.length);
}

function targetFile(pathname) {
  const relativePath = stripDeploymentBase(pathname);
  if (!relativePath || relativePath.endsWith("/")) {
    return path.join(distRoot, relativePath, "index.html");
  }
  return path.join(distRoot, relativePath);
}

function decodeHtmlUrl(value) {
  return value.replaceAll("&amp;", "&");
}

async function assertInternalTarget(rawUrl, documentUrl) {
  if (!rawUrl || /^(mailto:|tel:|data:|javascript:|blob:)/i.test(rawUrl)) return;

  const url = new URL(decodeHtmlUrl(rawUrl), documentUrl);
  if (url.origin !== siteOrigin) return;

  const decodedPath = decodeURIComponent(url.pathname);
  const file = targetFile(decodedPath);
  await assert.doesNotReject(access(file), `Missing internal target for ${rawUrl}: ${file}`);

  if (url.hash && path.extname(file) === ".html") {
    const html = await readFile(file, "utf8");
    const id = decodeURIComponent(url.hash.slice(1));
    assert.ok(html.includes(`id="${id}"`), `Missing #${id} target in ${decodedPath}`);
  }
}

test("built pages keep every internal file and anchor inside the deployment base", async () => {
  assert.equal(siteUrl, expectedSiteUrl, "SITE_URL must equal SITE_ORIGIN + SITE_BASE.");

  const pages = [
    { file: path.join(distRoot, "index.html"), url: homeUrl },
    { file: path.join(distRoot, "reviews", "index.html"), url: new URL("reviews/", homeUrl).href },
  ];

  for (const page of pages) {
    const html = await readFile(page.file, "utf8");
    const attributes = html.matchAll(/\b(imagesrcset|srcset|href|src)="([^"]+)"/gi);

    for (const match of attributes) {
      const candidates = /srcset$/i.test(match[1])
        ? match[2].split(",").map((item) => item.trim().split(/\s+/)[0])
        : [match[2]];
      for (const candidate of candidates) await assertInternalTarget(candidate, page.url);
    }
  }
});
