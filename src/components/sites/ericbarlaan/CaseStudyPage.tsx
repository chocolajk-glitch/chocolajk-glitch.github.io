import Image from "next/image";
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
          <header className="case-hero">
            <div className="wrap">
              <Link className="back-link" href="/#projects">
                ← 全部项目
              </Link>

              <div className="case-hero-grid">
                <div>
                  <p className="case-kicker">{study.eyebrow}</p>
                  <h1>{study.title}</h1>
                  <p className="case-lede">{study.lede}</p>
                  <ul className="tag-list" aria-label="技术标签">
                    {study.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>

                <figure className="case-cover">
                  <Image
                    src={`/covers/${study.slug}.svg`}
                    alt={`${study.title}的结构示意图`}
                    width={1200}
                    height={800}
                    sizes="(max-width: 900px) 100vw, 440px"
                  />
                  <figcaption>结构示意 · 非界面截图</figcaption>
                </figure>
              </div>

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

          <div className="wrap case-body">
            <div className="case-main">
              <section className="case-block">
                <span className="case-block-num">01 / 背景</span>
                <h2>问题是什么</h2>
                <p className="case-problem">{study.problem}</p>
              </section>

              <section className="case-block">
                <span className="case-block-num">02 / 我的贡献</span>
                <h2>我做了什么</h2>
                <p>{study.approachIntro}</p>
                <div className="contribution-grid">
                  {study.contributions.map((item, index) => (
                    <div className="contribution-card" key={item.title}>
                      <span className="contribution-no">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="case-block">
                <span className="case-block-num">03 / 结果</span>
                <h2>{study.outcomeTitle}</h2>
                <div className="outcome-panel">
                  <p>{study.outcome.intro}</p>
                  {study.outcome.bullets.length > 0 ? (
                    <ul className="outcome-list">
                      {study.outcome.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  <p className="outcome-closing">{study.outcome.closing}</p>
                </div>
              </section>

              <section className="case-block">
                <span className="case-block-num">04 / 技术细节</span>
                <h2>实现方式</h2>
                <div className="approach-list">
                  {study.approach.map((item) => (
                    <div className="approach-item" key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  ))}
                </div>
                {study.explorer === "retrieval" ? <RetrievalExplorer /> : null}
              </section>
            </div>

            <aside className="case-aside" aria-label="项目说明与链接">
              <div className="aside-card">
                <p className="aside-eyebrow">About this project</p>
                <p className="aside-note">{study.asideNote}</p>
                <div className="aside-links">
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
                </div>
              </div>
            </aside>
          </div>

          <nav className="wrap case-next" aria-label="项目导航">
            <div>
              <p>下一个项目</p>
              {nextStudy ? (
                <Link className="case-next-title" href={`/projects/${nextStudy.slug}/`}>
                  {nextStudy.title} <span aria-hidden="true">→</span>
                </Link>
              ) : null}
            </div>
            <Link className="text-link" href="/#projects">
              回到所有项目 <span aria-hidden="true">↑</span>
            </Link>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
