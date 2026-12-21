import Image from "next/image";
import Link from "next/link";
import type { HomeProject } from "@/lib/portfolio";
import {
  aboutNote,
  aboutParagraphs,
  focusAreas,
  homeProjects,
  intro,
  noteTopics,
  now,
  site,
  timeline,
} from "@/lib/portfolio";
import { SiteFooter, SiteHeader, SiteSkipLink } from "./SiteChrome";

type SectionHeadProps = {
  index: string;
  label: string;
  title: string;
  lead: string;
};

function SectionHead({ index, label, title, lead }: SectionHeadProps) {
  return (
    <header className="section-head">
      <div>
        <p className="section-kicker">
          <span aria-hidden="true">{index} /</span>
          {label}
        </p>
        <h2 className="section-title">{title}</h2>
      </div>
      <p className="section-lead">{lead}</p>
    </header>
  );
}

function ProjectCard({ project, featured }: { project: HomeProject; featured: boolean }) {
  const href = `/projects/${project.slug}/`;

  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      <Link className="project-cover" href={href} aria-label={`查看${project.title}项目笔记`}>
        <Image
          src={`/covers/${project.slug}.svg`}
          alt={`${project.title}的结构示意图`}
          width={1200}
          height={800}
          sizes="(max-width: 960px) 100vw, (max-width: 1260px) 50vw, 560px"
        />
      </Link>
      <div className="project-card-body">
        <div className="project-topline">
          <span className="project-no">{project.number}</span>
          <span className="project-status">{project.status}</span>
        </div>
        <h3 className="project-title">
          <Link href={href}>{project.title}</Link>
        </h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-contribution">
          <span>我的参与</span>
          {project.contribution}
        </p>
        <div className="project-result">
          <span className="project-result-label">{project.sideTitle}</span>
          <p>{project.sideText}</p>
        </div>
        <div className="project-footer">
          <p className="project-tools">{project.tools}</p>
          <Link className="text-link" href={href}>
            查看项目 <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function HomePage() {
  return (
    <>
      <SiteSkipLink />
      <SiteHeader />
      <main id="main">
        <section id="home" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span className="pulse-dot" aria-hidden="true" />
                2027 届 · 正在探索 AI 应用开发
              </p>
              <h1>
                你好，我是<span className="hero-name">杜逸剑</span>。
              </h1>
              <p className="hero-lead">{intro.lead}</p>
              <p className="hero-body">{intro.body}</p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href="#projects">
                  看看项目 <span aria-hidden="true">↓</span>
                </Link>
                <a className="btn btn-ghost" href={site.resume}>
                  下载简历 <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="hero-side">
              <figure className="portrait">
                <Image
                  src="/avatar.jpg"
                  alt="杜逸剑的卡通头像"
                  width={1058}
                  height={1058}
                  sizes="(max-width: 560px) 100px, (max-width: 820px) 120px, 286px"
                  loading="eager"
                />
              </figure>
              <aside className="now-card" aria-label="最近在做">
                <p className="now-label">
                  <span className="pulse-dot" aria-hidden="true" />
                  {now.label}
                </p>
                <p className="now-text">{now.text}</p>
              </aside>
            </div>
          </div>

          <div className="wrap hero-foot">
            <span className="hero-foot-label">正在探索</span>
            <ul className="focus-list" aria-label="关注方向">
              {focusAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <p className="hero-available">{intro.availability}</p>
          </div>
        </section>

        <section id="projects" className="section section-projects">
          <div className="wrap">
            <SectionHead
              index="01"
              label="Projects"
              title="把学到的东西，放进项目里。"
              lead="三个项目，来自实习与个人项目。这里写清楚：问题是什么、我参与了什么、结果如何。"
            />

            <div className="project-grid">
              {homeProjects.map((project, index) => (
                <ProjectCard key={project.slug} project={project} featured={index === 0} />
              ))}
            </div>
          </div>
        </section>

        <section id="notes" className="section notes-section">
          <div className="wrap">
            <div className="notes-board">
              <SectionHead
                index="02"
                label="Notes"
                title="学习与记录"
                lead="一些学习过程中的问题、想法，还有没做完的实验。会写得慢一点，但尽量写得真实。"
              />

              <div className="notes-layout">
                <div>
                  <p className="mini-label">准备中的主题</p>
                  <ul className="topic-list">
                    {noteTopics.map((topic) => (
                      <li className="note-topic" key={topic.name}>
                        <div>
                          <h3>{topic.name}</h3>
                          <p>{topic.description}</p>
                        </div>
                        <span className="note-topic-tag">整理中</span>
                      </li>
                    ))}
                  </ul>
                  <p className="notes-empty">
                    目前还没有发布完整的文章。等有值得写下来的内容，我会慢慢放在这里。
                  </p>
                </div>

                <div>
                  <p className="mini-label">已整理的项目笔记</p>
                  <ul className="reading-list">
                    {homeProjects.map((project) => (
                      <li key={project.slug}>
                        <Link href={`/projects/${project.slug}/`}>
                          <span className="reading-number">{project.number}</span>
                          <span className="reading-title">{project.title}</span>
                          <span className="reading-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="journey" className="section journey-section">
          <div className="wrap">
            <SectionHead
              index="03"
              label="Journey"
              title="还在继续的时间线"
              lead="从软件工程的学习，到两段 AI 全栈实习，再到现在继续探索 AI 应用开发。"
            />

            <ol className="journey-list">
              {timeline.map((item, index) => (
                <li
                  className={`journey-item${item.current ? " is-current" : ""}`}
                  key={`${item.period}-${item.title}`}
                >
                  <div className="journey-aside">
                    <span className="journey-step">{String(index + 1).padStart(2, "0")}</span>
                    <span className="journey-period">{item.period}</span>
                  </div>
                  <div className="journey-body">
                    <span className="journey-kind">{item.label}</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="wrap about-grid">
            <div className="about-intro">
              <p className="section-kicker">
                <span aria-hidden="true">04 /</span>
                About
              </p>
              <h2 className="section-title">关于我</h2>
              <dl className="about-facts">
                <div>
                  <dt>教育</dt>
                  <dd>
                    软件工程 · 本科
                    <br />
                    2023.09 — 2027.06
                  </dd>
                </div>
                <div>
                  <dt>英语</dt>
                  <dd>英语 CET-6</dd>
                </div>
                <div>
                  <dt>方向</dt>
                  <dd>AI 应用开发 / 后端</dd>
                </div>
              </dl>
            </div>

            <div className="about-copy">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="about-keywords" aria-label="关注方向">
                {focusAreas.map((area) => (
                  <span key={area}>{area}</span>
                ))}
              </div>
              <p className="about-note">{aboutNote}</p>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="wrap">
            <div className="contact-panel">
              <div className="contact-copy">
                <p className="section-kicker">
                  <span aria-hidden="true">05 /</span>
                  Contact
                </p>
                <h2>
                  有合适的机会，
                  <br />
                  或者只是想聊聊？
                </h2>
                <p>欢迎交流 AI 应用开发、Agent 或后端方向的机会，也可以来问我项目细节。</p>
              </div>

              <div className="contact-links">
                <a
                  className="contact-row"
                  href={`mailto:${site.email}`}
                  aria-label={`发送邮件到 ${site.email}`}
                >
                  <span className="contact-row-label">EMAIL</span>
                  <span className="contact-row-value">{site.email}</span>
                  <span className="contact-row-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <a
                  className="contact-row"
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-row-label">GITHUB</span>
                  <span className="contact-row-value">@chocolajk-glitch</span>
                  <span className="contact-row-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <a className="contact-row" href={site.resume}>
                  <span className="contact-row-label">RESUME</span>
                  <span className="contact-row-value">下载简历 PDF</span>
                  <span className="contact-row-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
