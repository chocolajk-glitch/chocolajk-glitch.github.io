import Image from "next/image";
import Link from "next/link";
import {
  aboutNote,
  aboutParagraphs,
  homeProjects,
  intro,
  site,
  timeline,
} from "@/lib/portfolio";
import { SiteFooter, SiteHeader, SiteSkipLink } from "./SiteChrome";

export function HomePage() {
  return (
    <>
      <SiteSkipLink />
      <SiteHeader />
      <main id="main">
        <section className="wrap intro">
          <div className="intro-layout">
            <div className="intro-content">
              <p className="location">{intro.location}</p>
              <h1>{intro.heading}</h1>
              <p className="intro-copy">{intro.lead}</p>
              <p>{intro.body}</p>
              <div className="intro-links">
                <a href={site.resume}>简历（PDF）</a>
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href={`mailto:${site.email}`}>发邮件</a>
              </div>
              <p className="availability">{intro.availability}</p>
            </div>
            <figure className="intro-avatar">
              <Image
                src="/avatar.jpg"
                alt="杜逸剑的卡通头像"
                width={1058}
                height={1058}
                sizes="(max-width: 520px) 100px, (max-width: 680px) 112px, (max-width: 760px) 144px, 200px"
                loading="eager"
              />
            </figure>
          </div>
        </section>

        <section id="work" className="wrap work">
          <div className="section-heading">
            <h2>项目</h2>
            <span>项目笔记与评测结果</span>
          </div>

          {homeProjects.map((project) => (
            <article className="project-row" key={project.slug}>
              <span className="project-number" aria-hidden="true">
                {project.number}
              </span>
              <div className="project-description">
                <h3>
                  <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
                </h3>
                <p className="project-tools">{project.tools}</p>
                <p>{project.summary}</p>
                <div className="project-links">
                  <Link href={`/projects/${project.slug}/`}>项目笔记</Link>
                </div>
                <p className="project-status">{project.status}</p>
              </div>
              <div className="project-side">
                <div className="project-note">
                  <h4>{project.sideTitle}</h4>
                  <p>{project.sideText}</p>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section id="about" className="wrap about">
          <h2>从实习到 AI 工程</h2>
          <div>
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <dl className="career-notes">
              {timeline.map((item) => (
                <div key={item.period}>
                  <dt>{item.period}</dt>
                  <dd>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="build-note">{aboutNote}</p>
          </div>
        </section>

        <section id="contact" className="wrap contact">
          <h2>联系我</h2>
          <div>
            <p>欢迎交流 AI 应用开发、Agent 或后端方向的机会，也可以来问我项目细节：</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
