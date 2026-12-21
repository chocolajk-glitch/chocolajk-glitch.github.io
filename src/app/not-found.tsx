import type { Metadata } from "next";
import Link from "next/link";
import {
  SiteFooter,
  SiteHeader,
  SiteSkipLink,
} from "@/components/sites/ericbarlaan/SiteChrome";
import { site } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "页面未找到",
};

export default function NotFound() {
  return (
    <>
      <SiteSkipLink />
      <SiteHeader />
      <main id="main" className="wrap legal-page">
        <Link className="back-link" href="/">
          ← 返回首页
        </Link>
        <p className="eyebrow">404</p>
        <h1>页面未找到</h1>
        <p className="lede">
          这个地址没有对应的页面。可以回到首页查看项目，或者直接给我发邮件。
        </p>
        <p className="legal-actions">
          <Link className="text-link" href="/">
            回到首页 <span aria-hidden="true">→</span>
          </Link>
          <a className="text-link" href={`mailto:${site.email}`}>
            给我写邮件 <span aria-hidden="true">↗</span>
          </a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
