import Link from "next/link";
import type { CaseStudy } from "@/lib/portfolio";
import { getCaseStudy } from "@/lib/portfolio";
import { RetrievalExplorer } from "./RetrievalExplorer";
import { SiteFooter, SiteHeader, SiteSkipLink } from "./SiteChrome";

type CaseStudyPageProps = {
  study: CaseStudy;
};

export function CaseStudyPage({ study }: CaseStudyPageProps) {
  const nextStudy = getCaseStudy(study.nextSlug);

  return (
    <>
      <SiteSkipLink />
      <SiteHeader />
      <main id="main" className="wrap">
        <section className="case-hero">
          <Link className="back-link" href="/#work">
            ← 全部项目
          </Link>
          <div className="eyebrow">{study.eyebrow}</div>
          <h1>{study.title}</h1>
          <p className="lede">{study.lede}</p>
          <div className="case-facts">
            {study.facts.map((fact) => (
              <div key={fact.label}>
                <small>{fact.label}</small>
                <p>{fact.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="case-layout">
            <article className="case-main">
              <div className="case-visual">
                <figure className="technical-figure">
                  <figcaption>{study.figureCaption}</figcaption>
                  <ol className="flow">
                    {study.flow.map((step) => (
                      <li key={step.title}>
                        {step.title}
                        <small>{step.detail}</small>
                      </li>
                    ))}
                  </ol>
                  <p>{study.figureNote}</p>
                </figure>
              </div>

              <h2>问题背景</h2>
              <p>{study.problem}</p>

              <h2>实现方式</h2>
              <p>{study.approachIntro}</p>
              <ul>
                {study.approach.map((item) => (
                  <li key={item.title}>
                    <b>{item.title}：</b>
                    {item.body}
                  </li>
                ))}
              </ul>

              {study.explorer === "retrieval" ? <RetrievalExplorer /> : null}

              <h2>{study.outcomeTitle}</h2>
              <p>{study.outcome.intro}</p>
              {study.outcome.bullets.length > 0 ? (
                <ul>
                  {study.outcome.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              <p>{study.outcome.closing}</p>
            </article>

            <aside className="case-aside" aria-label="项目详情">
              <div>
                <h3>{study.title}</h3>
                <div className="tags">
                  {study.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <p className="case-aside-note">{study.asideNote}</p>
              </div>
              <div>
                <h3>相关链接</h3>
                {study.links.map((link, index) => (
                  <a
                    key={link.href}
                    className={index === 0 ? "button" : undefined}
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </aside>
          </div>

          <div className="case-next">
            <div>
              <p>下一个项目</p>
              {nextStudy ? (
                <Link href={`/projects/${nextStudy.slug}/`}>
                  {nextStudy.title} →
                </Link>
              ) : null}
            </div>
            <div>
              <Link href="/#work">全部项目 →</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
