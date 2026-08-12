export type SiteEnvironment = {
  SITE_BASE?: string;
  SITE_ORIGIN?: string;
  SITE_URL?: string;
};

declare const __SITE_BASE__: string;
declare const __SITE_ORIGIN__: string;
declare const __SITE_URL__: string;

export type SiteConfig = {
  base: string;
  origin: string;
  url: string;
};

function normalizeBase(value?: string) {
  const input = value?.trim() || "/";

  if (input === "." || input === "./") {
    throw new Error('SITE_BASE must be an absolute pathname, not ".".');
  }

  const withLeadingSlash = input.startsWith("/") ? input : `/${input}`;
  const withoutDuplicateSlashes = withLeadingSlash.replace(/\/{2,}/g, "/");
  return withoutDuplicateSlashes === "/"
    ? "/"
    : `${withoutDuplicateSlashes.replace(/\/+$/, "")}/`;
}

function normalizeOrigin(value: string) {
  const origin = value.trim().replace(/\/+$/, "");
  const parsed = new URL(origin);

  if (parsed.pathname !== "/" || parsed.search || parsed.hash) {
    throw new Error("SITE_ORIGIN must contain only a URL origin.");
  }

  return parsed.origin;
}

export function createSiteConfig(
  environment: SiteEnvironment,
  fallbackOrigin: string,
): SiteConfig {
  const base = normalizeBase(environment.SITE_BASE);
  const origin = normalizeOrigin(environment.SITE_ORIGIN || fallbackOrigin);
  const expectedUrl = `${origin}${base === "/" ? "" : base.slice(0, -1)}`;
  const suppliedUrl = environment.SITE_URL?.trim().replace(/\/+$/, "");

  if (suppliedUrl && suppliedUrl !== expectedUrl) {
    throw new Error(
      `SITE_URL must equal SITE_ORIGIN plus SITE_BASE (${expectedUrl}).`,
    );
  }

  return { base, origin, url: suppliedUrl || expectedUrl };
}

const nodeEnvironment = (
  globalThis as typeof globalThis & {
    process?: { env?: SiteEnvironment };
  }
).process?.env;

const runtimeFallbackOrigin =
  typeof __SITE_ORIGIN__ === "undefined"
    ? nodeEnvironment?.SITE_ORIGIN || "http://localhost:4174"
    : __SITE_ORIGIN__;

const injectedEnvironment: SiteEnvironment = {
  SITE_BASE:
    typeof __SITE_BASE__ === "undefined" ? nodeEnvironment?.SITE_BASE : __SITE_BASE__,
  SITE_ORIGIN:
    typeof __SITE_ORIGIN__ === "undefined"
      ? nodeEnvironment?.SITE_ORIGIN
      : __SITE_ORIGIN__,
  SITE_URL:
    typeof __SITE_URL__ === "undefined" ? nodeEnvironment?.SITE_URL : __SITE_URL__,
};

export const siteConfig = createSiteConfig(injectedEnvironment, runtimeFallbackOrigin);

function isExternalReference(value: string) {
  return /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(value);
}

export function sitePath(value = "/") {
  if (!value || value.startsWith("#") || isExternalReference(value)) return value;

  const logicalPath = value.startsWith("/") ? value : `/${value}`;
  if (siteConfig.base === "/") return logicalPath;

  const baseWithoutSlash = siteConfig.base.slice(0, -1);
  if (
    logicalPath === baseWithoutSlash ||
    logicalPath.startsWith(siteConfig.base)
  ) {
    return logicalPath;
  }

  return `${siteConfig.base}${logicalPath.slice(1)}`;
}

export function stripSiteBase(pathname: string) {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (siteConfig.base === "/") return normalizedPath;

  const baseWithoutSlash = siteConfig.base.slice(0, -1);
  if (normalizedPath === baseWithoutSlash || normalizedPath === siteConfig.base) {
    return "/";
  }

  return normalizedPath.startsWith(siteConfig.base)
    ? `/${normalizedPath.slice(siteConfig.base.length)}`
    : normalizedPath;
}

export function absoluteSiteUrl(logicalPath = "/") {
  const path = logicalPath.startsWith("#") ? `/${logicalPath}` : logicalPath;
  return new URL(sitePath(path), `${siteConfig.origin}/`).href;
}
