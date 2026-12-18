import type { Metadata } from "next";
import Link from "next/link";
import {
  SiteFooter,
  SiteHeader,
  SiteSkipLink,
} from "@/components/sites/ericbarlaan/SiteChrome";
import { site } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "隐私",
  description: `${site.name}的个人作品集隐私说明。`,
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteSkipLink />
      <SiteHeader />
      <main id="main" className="wrap">
        <section className="case-hero">
          <Link className="back-link" href="/">
            ← 返回首页
          </Link>
          <h1>隐私</h1>
          <p className="lede">本站没有账号、联系表单，也不需要麦克风权限。</p>
        </section>
        <article className="case-main privacy-body">
          <h2>本站做什么</h2>
          <p>
            这是一个个人作品集网站，不使用自定义统计、广告追踪或访客数据库。页面中的交互内容只在浏览器本地运行，不会连接语音或 AI 服务。
          </p>
          <h2>托管与外部服务</h2>
          <p>
            本站通过 GitHub Pages 托管；访问时 GitHub 可能按其自身政策处理技术请求数据。字体来自访问者设备。指向
            GitHub、邮箱等服务的链接会离开本站，并适用相应服务的隐私政策。
          </p>
          <h2>联系</h2>
          <p>
            邮箱链接会打开你的邮件应用；只有你选择发送时才会实际发出邮件。请勿在首封邮件中发送敏感信息。
          </p>
          <p>更新日期：2026 年 12 月 18 日。</p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
