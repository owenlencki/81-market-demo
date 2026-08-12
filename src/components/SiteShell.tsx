import type { ReactNode } from "react";
import { sitePath } from "../site";
import { MobileActionBar } from "./MobileActionBar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

type SiteShellProps = {
  children: ReactNode;
  headerTone?: "default" | "overlay";
};

export function SiteShell({ children, headerTone = "default" }: SiteShellProps) {
  return (
    <>
      <a className="skip-link" href={sitePath("#main-content")}>
        Skip to main content
      </a>
      <SiteHeader tone={headerTone} />
      {children}
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
