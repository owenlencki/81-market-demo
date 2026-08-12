import assert from "node:assert/strict";
import { access, readFile, readdir, stat } from "node:fs/promises";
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
const reviewsUrl = new URL("reviews/", homeUrl).href;
const isPagesMode = siteBase !== "/";

function decodeHtmlUrl(value) {
  return value.replaceAll("&amp;", "&");
}

async function textOutputFiles(directory) {
  const output = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) output.push(...(await textOutputFiles(absolutePath)));
    else if (/\.(?:html|js|css|xml|txt)$/i.test(entry.name)) output.push(absolutePath);
  }
  return output.sort();
}

function documentUrlForFile(file) {
  const relative = path.relative(distRoot, file).split(path.sep).join("/");
  if (relative === "index.html") return homeUrl;
  if (relative.endsWith("/index.html")) {
    return new URL(relative.slice(0, -"index.html".length), homeUrl).href;
  }
  return new URL(relative, homeUrl).href;
}

function assertPagesHtmlUrlsStayUnderBase(html, file) {
  const documentUrl = documentUrlForFile(file);
  const attributes = html.matchAll(/\b(imagesrcset|srcset|href|src)="([^"]+)"/gi);

  for (const match of attributes) {
    const candidates = /srcset$/i.test(match[1])
      ? match[2].split(",").map((item) => item.trim().split(/\s+/)[0])
      : [match[2]];

    for (const encodedCandidate of candidates) {
      const candidate = decodeHtmlUrl(encodedCandidate);
      if (!candidate || candidate.startsWith("#")) continue;
      if (/^(mailto:|tel:|data:|javascript:|blob:)/i.test(candidate)) continue;

      const url = new URL(candidate, documentUrl);
      if (url.origin !== siteOrigin) continue;
      assert.ok(
        candidate.startsWith("/") || /^[a-z][a-z\d+.-]*:/i.test(candidate),
        `Pages output must use a base-prefixed or absolute same-origin URL, not ${candidate} in ${file}`,
      );
      assert.ok(
        url.pathname === siteBase.slice(0, -1) || url.pathname.startsWith(siteBase),
        `Pages URL escaped SITE_BASE ${siteBase}: ${candidate} in ${file}`,
      );
    }
  }
}

test("output URL configuration is exactly local or the assigned GitHub Pages target", () => {
  assert.equal(siteUrl, expectedSiteUrl, "SITE_URL must equal SITE_ORIGIN + SITE_BASE.");
  assert.equal(new URL(siteBase, `${siteOrigin}/`).href, homeUrl);

  if (isPagesMode) {
    assert.equal(siteBase, "/81-market-demo/");
    assert.equal(siteOrigin, "https://owenlencki.github.io");
    assert.equal(siteUrl, "https://owenlencki.github.io/81-market-demo");
  } else {
    assert.equal(siteBase, "/");
    assert.equal(siteOrigin, "http://localhost:4174");
    assert.equal(siteUrl, "http://localhost:4174");
  }
});

test("output contains two real prerendered routes, an exact sitemap, and no SPA fallback", async () => {
  const homeFile = path.join(distRoot, "index.html");
  const reviewsFile = path.join(distRoot, "reviews", "index.html");
  assert.ok((await stat(homeFile)).isFile());
  assert.ok((await stat(reviewsFile)).isFile());

  const [homeHtml, reviewsHtml, sitemap, robots] = await Promise.all([
    readFile(homeFile, "utf8"),
    readFile(reviewsFile, "utf8"),
    readFile(path.join(distRoot, "sitemap.xml"), "utf8"),
    readFile(path.join(distRoot, "robots.txt"), "utf8"),
  ]);
  assert.match(homeHtml, /<h1[^>]*>Sip, shop &amp; discover something new in King\.<\/h1>/);
  assert.match(reviewsHtml, /<h1[^>]*>The kind of place people tell friends about\.<\/h1>/);
  assert.match(homeHtml, /name="robots" content="noindex, nofollow, noarchive, nosnippet"/);
  assert.match(reviewsHtml, /name="robots" content="noindex, nofollow, noarchive, nosnippet"/);
  const robotLines = robots.split(/\r?\n/).map((line) => line.trim());
  assert.ok(robotLines.includes("User-agent: *"));
  assert.ok(robotLines.includes("Allow: /"));
  assert.doesNotMatch(robots, /^Disallow:/mi);
  assert.deepEqual(
    robotLines.filter((line) => line.startsWith("Sitemap:")),
    [`Sitemap: ${new URL("sitemap.xml", homeUrl).href}`],
  );

  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(sitemapUrls, [homeUrl, reviewsUrl]);

  await assert.rejects(
    access(path.join(distRoot, "404.html")),
    (error) => error?.code === "ENOENT",
    "A generated 404.html SPA fallback must not replace the real reviews document.",
  );
});

test("GitHub Pages text output has no localhost or domain-root URL leaks", async (context) => {
  if (!isPagesMode) {
    context.skip("Root URLs and localhost metadata are intentional in local mode.");
    return;
  }

  const files = await textOutputFiles(distRoot);
  assert.ok(files.length > 0, "Expected built text output to audit.");

  const rootJsPropertyLeak =
    /["']?(?:href|src|srcSet|srcset|imagesrcset|canonical|image|url)["']?\s*:(["'`])\/(?:assets|images|reviews|#(?:shop|sip|visit))(?=\/|#|["'`])/;
  const rootCssUrlLeak = /url\(\s*["']?\/(?:assets|images|reviews)(?:\/|\))/i;
  const localhostLeak = /https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?/i;

  for (const file of files) {
    const content = await readFile(file, "utf8");
    assert.doesNotMatch(content, localhostLeak, `Localhost URL leaked into ${file}`);
    if (file.endsWith(".js")) {
      assert.doesNotMatch(
        content,
        rootJsPropertyLeak,
        `Domain-root route or asset property leaked into ${file}`,
      );
    }
    assert.doesNotMatch(content, rootCssUrlLeak, `Domain-root CSS asset leaked into ${file}`);
    if (file.endsWith(".html")) assertPagesHtmlUrlsStayUnderBase(content, file);
  }
});
