import Link from "next/link";
import { site } from "@/lib/portfolio";

export function SiteSkipLink() {
  return (
    <a className="skip" href="#main">
      跳到正文
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="wrap">
      <nav className="nav" aria-label="主导航">
        <Link className="brand" href="/" aria-label={`${site.name}，回到首页`}>
          {site.name}
          <span> / {site.role}</span>
        </Link>
        <div className="nav-links">
          <Link href="/#work">项目</Link>
          <Link href="/#about">背景</Link>
          <a href={`mailto:${site.email}`}>邮箱</a>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="wrap footer">
      <span>© 2026 {site.name} · 中国平顶山</span>
      <div>
        <a href={site.github} target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
        <a href={`mailto:${site.email}`}>邮箱 ↗</a>
        <a href="/privacy/">隐私</a>
      </div>
    </footer>
  );
}
