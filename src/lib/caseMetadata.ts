import type { Metadata } from "next";
import { site, type CaseStudy } from "./portfolio";

export function caseMetadata(study: CaseStudy): Metadata {
  const path = `/projects/${study.slug}/`;

  return {
    title: study.title,
    description: study.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "zh_CN",
      url: path,
      siteName: site.blogName,
      title: `${study.title} · ${site.blogName}`,
      description: study.metaDescription,
    },
    twitter: {
      card: "summary",
      title: `${study.title} · ${site.blogName}`,
      description: study.metaDescription,
    },
  };
}
