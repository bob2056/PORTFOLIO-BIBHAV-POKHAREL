import React from "react";
import Link from "next/link";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Project } from "@/types";
import { ProjectImage } from "./ProjectImage";

interface ProjectCardProps {
  project: Project;
}

const LINK =
  "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line px-3 text-xs font-semibold text-fg-muted hover:border-accent transition-colors";

// Image first. Problem and trade-off are on the detail page.
export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-card">
      <div className="relative aspect-video border-b border-line bg-subtle">
        <ProjectImage
          src={project.image}
          title={`Screenshot of ${project.title}`}
          technologies={project.technologies}
          repoUrl={project.githubUrl}
          sizes="(max-width: 640px) 100vw, 50vw"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="font-mono text-xs text-fg-muted">{project.category}</p>
        <h3 className="text-xl font-bold leading-snug text-fg">{project.title}</h3>
        <p className="leading-relaxed text-fg-muted">{project.shortDescription}</p>

        <ul aria-label="Stack" className="flex flex-wrap gap-2 font-mono text-xs">
          {project.technologies.map((tech) => (
            <li key={tech} className="rounded-md bg-muted px-2 py-1 text-fg">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Link href={`/projects/${project.slug}`} aria-label={`View details of ${project.title}`} className={LINK}>
            Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${project.title}`} className={LINK}>
              <Github className="w-3.5 h-3.5" />
              Source
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${project.title}`} className={LINK}>
              <ExternalLink className="w-3.5 h-3.5" />
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
