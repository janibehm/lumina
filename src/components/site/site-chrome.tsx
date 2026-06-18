"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";

/** Wraps page content with the site nav + footer, except inside the
 *  embedded Studio which ships its own chrome. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith("/studio")) {
    return children;
  }

  return (
    <>
      <SiteNav key={pathname ?? "/"} />
      {/* `main` carries the fixed-nav offset (`main { padding-top: 60px }`).
          Centralised here so every page gets it once — pages render their
          blocks directly, never their own <main>. */}
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
