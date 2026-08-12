import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { business } from "../data";
import { sitePath, stripSiteBase } from "../site";

const navItems = [
  { label: "Shop", href: sitePath("/#shop") },
  { label: "Sip", href: sitePath("/#sip") },
  { label: "Reviews", href: sitePath("/reviews/") },
  { label: "Visit", href: sitePath("/#visit") },
] as const;

function normalizePathname(pathname: string) {
  const routePath = stripSiteBase(pathname);
  if (routePath === "/") return routePath;
  return routePath.replace(/\/+$/, "");
}

export function SiteHeader({ tone = "default" }: { tone?: "default" | "overlay" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (tone !== "overlay") return;
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [tone]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      window.requestAnimationFrame(() => menuToggleRef.current?.focus());
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleMobileNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);

    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const destination = new URL(href, window.location.href);
    const isSameDocument =
      destination.origin === window.location.origin &&
      normalizePathname(destination.pathname) === normalizePathname(window.location.pathname) &&
      destination.search === window.location.search;

    if (!isSameDocument || !destination.hash) return;

    event.preventDefault();
    const target = document.getElementById(destination.hash.slice(1));

    if (!target) {
      window.requestAnimationFrame(() => menuToggleRef.current?.focus());
      return;
    }

    const labelledById = target.getAttribute("aria-labelledby")?.trim().split(/\s+/)[0];
    const labelledHeading = labelledById ? document.getElementById(labelledById) : null;
    const focusTarget = labelledHeading ?? target;

    if (!focusTarget.hasAttribute("tabindex")) {
      focusTarget.setAttribute("tabindex", "-1");
    }

    window.requestAnimationFrame(() => {
      if (window.location.hash !== destination.hash) {
        window.history.pushState(null, "", `${destination.pathname}${destination.search}${destination.hash}`);
      }

      focusTarget.focus({ preventScroll: true });
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    });
  };

  return (
    <header
      className={`site-header${tone === "overlay" ? " site-header-overlay" : ""}${scrolled ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}`}
    >
      <div className="header-inner">
        <a className="brand-link" href={sitePath("/")} aria-label="81 Market home">
          <img
            src={sitePath("/images/logo-320.png")}
            alt="81 Market, Waupaca Wisconsin"
            width="320"
            height="320"
          />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-phone" href={business.phoneHref}>
          <Phone aria-hidden="true" size={17} strokeWidth={1.8} />
          <span>{business.phoneDisplay}</span>
        </a>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`mobile-nav${open ? " is-open" : ""}`}
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(event) => handleMobileNavClick(event, item.href)}
          >
            {item.label}
          </a>
        ))}
        <a href={business.phoneHref} onClick={() => setOpen(false)}>
          Call {business.phoneDisplay}
        </a>
      </nav>
    </header>
  );
}
