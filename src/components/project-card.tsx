import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card-head">
        <span className="project-index">{project.index}</span>
        <span className="project-eyebrow">{project.eyebrow}</span>
      </div>
      <div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
      </div>
      <div className="tag-list" aria-label="Technologies">
        {project.technologies.slice(0, 5).map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
      <Link className="project-link" href={`/projects/${project.slug}`}>
        Read case study <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}
