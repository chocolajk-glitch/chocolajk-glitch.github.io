import { DemoLink } from "./DemoLink";
import Image from "next/image";
import Link from "next/link";
import { aboutNote, aboutParagraphs, focusAreas, homeProjects, intro, noteCategories, notes, now, site, timeline } from "@/lib/portfolio";
import { NotesNotebook } from "./NotesNotebook";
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
      <p className="section-index">
        {index} / {label}
      </p>
      <div className="section-head-row">
        <h2 className="section-title">{title}</h2>
        <p className="section-lead">{lead}</p>
      </div>
    </header>
  );
}

export function HomePage() {
  return (
    <>
      <SiteSkipLink />
      <SiteHeader />
      <main id="main">
        <section id="home" className="hero">
          <div className="wrap">
            <div className="hero-overline">
              <span className="hero-overline-title">Personal site &amp; notebook</span>
              <span>2026</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-title-intro">你好，我是</span>
              <span className="hero-title-name">{site.name}</span>
              <span className="hero-title-mark">。</span>
            </h1>

            <div className="hero-grid">
              <div className="hero-copy">
                <p className="hero-lede">{intro.lead}</p>
                <p className="hero-body">{intro.body}</p>
                <p className="hero-meta">
                  {intro.location}
                  <br />
                  {intro.availability}
                </p>
                <p className="hero-now">
                  <span className="meta-label">{now.label}</span>
                  {now.text}
                </p>
              </div>

              <figure className="hero-portrait">
                <Image
                  src="/avatar.jpg"
                  alt="杜逸剑的卡通头像"
                  width={1058}
                  height={1058}
                  sizes="(max-width: 720px) 104px, 146px"
                  loading="eager"
                />
                <figcaption>杜逸剑 / 2026</figcaption>
              </figure>
            </div>

            <div className="hero-foot">
              <nav className="hero-links" aria-label="个人链接">
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <a href={`mailto:${site.email}`}>
                  Email <span aria-hidden="true">↗</span>
                </a>
                <a href={site.resume}>
                  简历 PDF <span aria-hidden="true">↓</span>
                </a>
              </nav>
              <p className="hero-foot-note">向下，慢慢看。</p>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="wrap">
            <SectionHead
              index="01"
              label="Projects"
              title="项目"
              lead="三个项目，按「背景、参与、结果、实现细节」整理。"
            />

            <div className="project-list">
              {homeProjects.map((project) => {
                const href = `/projects/${project.slug}/`;

                return (
                  <article className="project-row" key={project.slug}>
                    <span className="project-number" aria-hidden="true">
                      {project.number}
                    </span>

                    <div className="project-main">
                      <p className="project-type">{project.status}</p>
                      <h3 className="project-title">
                        <Link href={href}>{project.title}</Link>
                      </h3>
                      {project.slug === "deerflow-agent" && <DemoLink />}
                      <p className="project-summary">{project.summary}</p>
                      <p className="project-contribution">
                        <span className="meta-label">我的参与</span>
                        {project.contribution}
                      </p>
                    </div>

                    <div className="project-side">
                      <div>
                        <p className="meta-label">主要技术</p>
                        <p className="project-tools">{project.tools}</p>
                      </div>
                      <div>
                        <p className="meta-label">{project.sideTitle}</p>
                        <p className="project-result">{project.sideText}</p>
                      </div>
                      <Link className="project-link" href={href}>
                        项目详情 <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="notes" className="section">
          <div className="wrap">
            <SectionHead
              index="02"
              label="Notes"
              title="笔记"
              lead="技术学习与实践记录。先把已经整理好的项目笔记放在这里，新的内容慢慢补。"
            />
            <DemoLink featured />
            <NotesNotebook notes={notes} categories={noteCategories} />
          </div>
        </section>

        <section id="journey" className="section">
          <div className="wrap">
            <SectionHead
              index="03"
              label="Journey"
              title="经历"
              lead="从软件工程的学习，到两段 AI 全栈实习，再到现在继续探索 AI 应用开发。"
            />

            <ol className="journey-list">
              {timeline.map((item) => (
                <li
                  className={`journey-item${item.current ? " is-current" : ""}`}
                  key={`${item.period}-${item.title}`}
                >
                  <div className="journey-when">
                    <p className="journey-period">{item.period}</p>
                    <span className="journey-kind">{item.label}</span>
                  </div>
                  <div className="journey-copy">
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="section">
          <div className="wrap">
            <SectionHead
              index="04"
              label="About"
              title="关于"
              lead="关于我、正在关注的方向，以及这个站点里的文字与数据从哪里来。"
            />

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

            <div className="about-copy">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="about-foot">
              <div className="about-focus">
                <p className="meta-label">正在探索</p>
                <p>{focusAreas.join(" / ")}</p>
              </div>
              <p className="about-note">{aboutNote}</p>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="wrap">
            <SectionHead
              index="05"
              label="Contact"
              title="联系"
              lead="有合适的项目或实习机会，或者只是想聊聊技术，都可以给我写邮件。"
            />

            <div className="contact-body">
              <a
                className="contact-email"
                href={`mailto:${site.email}`}
                aria-label={`发送邮件到 ${site.email}`}
              >
                {site.email}
                <span aria-hidden="true">↗</span>
              </a>

              <dl className="contact-list">
                <div>
                  <dt>GitHub</dt>
                  <dd>
                    <a href={site.github} target="_blank" rel="noopener noreferrer">
                      chocolajk-glitch <span aria-hidden="true">↗</span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Resume</dt>
                  <dd>
                    <a href={site.resume}>
                      简历 PDF <span aria-hidden="true">↓</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
