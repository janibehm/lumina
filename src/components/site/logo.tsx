import Link from "next/link";

/** Lumina wordmark — a rotated square glyph plus the name. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link className={className ?? "nav-logo"} href="/" aria-label="Lumina home">
      <span className="glyph" aria-hidden="true" />
      Lumina
    </Link>
  );
}
