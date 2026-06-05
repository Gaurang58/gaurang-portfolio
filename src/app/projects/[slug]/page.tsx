import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Reveal } from "@/components/reveal";
import { SiteNav } from "@/components/site-nav";
import { projectBySlug, projects } from "@/data/portfolio";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <SiteNav />
      <main className="case-study">
        <section className="case-hero shell">
          <Link className="back-link" href="/#projects"><ArrowLeft size={16} /> Selected work</Link>
          <Reveal>
            <div className="case-title-row">
              <div>
                <p className="kicker"><span>{project.index}</span> {project.eyebrow}</p>
                <h1>{project.title}</h1>
              </div>
              <span className="case-period">{project.period}</span>
            </div>
            <p className="case-intro">{project.longSummary}</p>
            <div className="case-actions">
              <a className="button button-primary" href={project.repoUrl} target="_blank" rel="noreferrer">
                {project.repoLabel} <ArrowUpRight size={16} />
              </a>
              <span>{project.impact}</span>
            </div>
          </Reveal>
        </section>

        <section className="case-architecture">
          <div className="shell">
            <Reveal>
              <p className="micro-label">SYSTEM FLOW</p>
              <ArchitectureDiagram nodes={project.architecture} />
            </Reveal>
          </div>
        </section>

        <section className="case-content shell">
          <aside>
            <p className="micro-label">TECHNOLOGIES</p>
            <div className="case-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
          </aside>
          <div className="case-sections">
            {project.sections.map((section, index) => (
              <Reveal className="case-section" key={section.title} delay={index * 0.04}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h2>{section.title}</h2>{section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="next-project shell">
          {(() => {
            const currentIndex = projects.findIndex((item) => item.slug === project.slug);
            const next = projects[(currentIndex + 1) % projects.length];
            return (
              <Link href={`/projects/${next.slug}`}>
                <span>Next case study</span>
                <strong>{next.title}</strong>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            );
          })()}
        </section>
      </main>
    </>
  );
}
