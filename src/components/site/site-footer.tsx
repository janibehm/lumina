import Link from "next/link";
import { Logo } from "./logo";
import { footerColumns } from "./navigation";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <form className="newsletter" action="#" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email for the changelog" aria-label="Email" />
              <button className="btn btn-ghost btn-sm" type="submit">
                Subscribe
              </button>
            </form>
            <span className="status-line">
              <span className="dot" />
              api.lumina.dev · operational
            </span>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title} className="footer-col">
              <h4>{column.title}</h4>
              {column.items.map((item) => (
                <Link key={`${column.title}-${item.label}`} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>&copy; {year} Lumina Financial Technologies</span>
          <div className="compliance">
            <span>
              <i />
              Independently audited
            </span>
            <span>
              <i />
              GDPR-ready
            </span>
            <span>
              <i />
              EU data residency
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
