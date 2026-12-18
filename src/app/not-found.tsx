import type { Metadata } from "next";
import Link from "next/link";
import {
  SiteFooter,
  SiteHeader,
  SiteSkipLink,
} from "@/components/sites/ericbarlaan/SiteChrome";

export const metadata: Metadata = {
  title: "页面未找到",
};

export default function NotFound() {
  return (
    <>
      <SiteSkipLink />
      <SiteHeader />
      <main id="main" className="wrap">
        <section className="case-hero">
          <Link className="back-link" href="/">
            ← 返回首页
          </Link>
          <div className="eyebrow">404</div>
          <h1>页面未找到</h1>
          <p className="lede">
            这个地址没有对应的页面。可以回到首页查看项目，或者直接给我发邮件。
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
