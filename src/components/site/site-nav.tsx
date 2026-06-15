"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/styles";
import { Logo } from "./logo";
import { isCurrentPath, navItems } from "./navigation";

export function SiteNav() {
  const pathname = usePathname();
  const currentPathname = pathname || "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled((window.scrollY || window.pageYOffset || 0) > 8);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // The sheet closes on route change automatically: SiteChrome remounts
  // SiteNav with a pathname `key`. Here we only handle Escape.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={cn("nav", scrolled && "scrolled")}>
        <div className="nav-inner">
          <Logo />
          <nav className="nav-links" aria-label="Main">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrentPath(currentPathname, item) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="nav-cta">
            <Link className="signin" href="/contact">
              Sign in
            </Link>
            <Link className="btn btn-primary btn-sm" href="/contact">
              Get started
            </Link>
          </div>
          <button
            type="button"
            className={cn("nav-burger", menuOpen && "open")}
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="nav-mobile"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
      <nav id="nav-mobile" className={cn("nav-mobile", menuOpen && "open")} aria-label="Mobile">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
        <Link href="/contact">Contact sales</Link>
      </nav>
    </>
  );
}
