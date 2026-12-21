import { DemoLink } from "./DemoLink";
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
      <main id="main">
        <article>
          <header className="case-head">
            <div className="wrap">
              <div className="case-topline">
                <Link className="back-link" href="/#projects">
                  ← 全部项目
                </Link>
                <p className="case-eyebrow">{study.eyebrow}</p>
              </div>

              <h1 className="case-title">{study.title}</h1>
              <p className="case-lede">{study.lede}</p>

              {study.slug === "deerflow-agent" && <DemoLink featured />}
              <ul className="case-tags" aria-label="技术标签">
                {study.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <dl className="case-facts">
                {study.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </header>

          <div className="wrap case-layout">
            <div className="case-main">
              <section className="case-section">
                <p className="case-section-label">01 / 背景</p>
                <h2>问题是什么</h2>
                <p className="case-problem">{study.problem}</p>

                <figure className="case-flow">
                  <figcaption className="case-flow-caption">
                    <span className="meta-label">流程示意</span>
                    {study.figureCaption}
                  </figcaption>
                  <ol>
                    {study.flow.map((step, index) => (
                      <li key={step.title}>
                        <span className="flow-number">{String(index + 1).padStart(2, "0")}</span>
                        <h3>{step.title}</h3>
                        <p>{step.detail}</p>
                      </li>
                    ))}
                  </ol>
                  <p className="case-flow-note">{study.figureNote}</p>
                </figure>
              </section>

              <section className="case-section">
                <p className="case-section-label">02 / 我的贡献</p>
                <h2>我做了什么</h2>
                <p>{study.approachIntro}</p>
                <ol className="contribution-list">
                  {study.contributions.map((item, index) => (
                    <li className="contribution-item" key={item.title}>
                      <span className="contribution-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="case-section">
                <p className="case-section-label">03 / 结果</p>
                <h2>{study.outcomeTitle}</h2>
                <div className="case-outcome">
                  <p>{study.outcome.intro}</p>
                  {study.outcome.bullets.length > 0 ? (
                    <ul className="outcome-list">
                      {study.outcome.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  <p className="case-outcome-closing">{study.outcome.closing}</p>
                </div>
              </section>

              <section className="case-section">
                <p className="case-section-label">04 / 技术细节</p>
                <h2>实现方式</h2>
                <ol className="approach-list">
                  {study.approach.map((item, index) => (
                    <li className="approach-item" key={item.title}>
                      <span className="approach-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                {study.explorer === "retrieval" ? <RetrievalExplorer /> : null}
              </section>
            </div>

            <aside className="case-aside" aria-label="项目说明与链接">
              <div className="case-aside-inner">
                <p className="case-aside-title">About this note</p>
                <p className="case-aside-note">{study.asideNote}</p>
                <nav className="case-aside-links" aria-label="项目相关链接">
                  {study.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          </div>

          <nav className="wrap case-next" aria-label="项目导航">
            <div>
              <p className="meta-label">下一个项目</p>
              {nextStudy ? (
                <Link className="case-next-title" href={`/projects/${nextStudy.slug}/`}>
                  {nextStudy.title} <span aria-hidden="true">→</span>
                </Link>
              ) : null}
            </div>
            <Link className="case-next-back" href="/#projects">
              回到所有项目 <span aria-hidden="true">↑</span>
            </Link>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
