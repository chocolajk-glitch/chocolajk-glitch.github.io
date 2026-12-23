import Link from "next/link";
import { site } from "@/lib/portfolio";

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Projects", href: "/#projects" },
  { label: "Notes", href: "/#notes" },
  { label: "Journey", href: "/#journey" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function SiteSkipLink() {
  return (
    <a className="skip" href="#main">
      跳到正文
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/" aria-label={`${site.blogName}，回到首页`}>
          <span className="brand-name">{site.blogName}</span>
          <span className="brand-dot" aria-hidden="true">
            .
          </span>
          <span className="brand-note">{site.role}</span>
        </Link>
        <nav className="site-nav" aria-label="主导航">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={item.label === "Contact" ? "nav-contact" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-id">
          <p className="footer-copy">© 2026 {site.name}</p>
          <p className="footer-motto">保持好奇，慢慢做。</p>
        </div>
        <nav className="footer-links" aria-label="页脚链接">
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a href={`mailto:${site.email}`}>Email ↗</a>
          <a href={site.resume}>Resume</a>
          <Link href="/privacy/">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}
