import Image from "next/image";
import Link from "next/link";
import type { projects } from "./projects.data";

type Project = (typeof projects)[number];

export default function ProjectCard({ project }: { project: Project }) {
  const { id, title, excerpt, date, cover, website, github, action } = project;
  const featured = id === "resume-builder";
  return (
    <article id={id} className={featured ? "project featured" : "project"}>
      <Image
        src={cover}
        width={project.width}
        height={project.height}
        sizes="(max-width: 767px) 90vw, (max-width: 1280px) 48vw, 600px"
        alt=""
        loading={featured ? "eager" : "lazy"}
        fetchPriority={featured ? "high" : "auto"}
      />
      <div className="project-copy">
        <p className="section-label">{date}</p>
        <h2>{title}</h2>
        <p className="description-muted leading-relaxed">{excerpt}</p>
        <div className="project-actions">
          {website.startsWith("/") ? (
            <Link className="text-link" href={website}>{action}</Link>
          ) : (
            <a className="text-link" href={website} target="_blank" rel="noopener noreferrer">{action}</a>
          )}
          <a className="text-link" href={github} target="_blank" rel="noopener noreferrer"
            aria-label={`Source code for ${title} on GitHub`}>Source code</a>
        </div>
      </div>
    </article>
  );
}
