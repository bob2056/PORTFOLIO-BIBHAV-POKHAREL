import React from "react";
import Link from "next/link";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

const LABEL = "text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400";
const LINK =
  "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-indigo-500 dark:hover:border-cyan-500 transition-colors";

// A full-width row, read in order: problem, stack, trade-off, links. Problem and trade-off show only when written.
export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article className="flex flex-col md:flex-row gap-4 md:gap-10 border-t border-slate-200 dark:border-slate-800 py-7">
      <div className="md:w-72 md:shrink-0">
        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
          {project.category}
        </p>
        <h3 className="mt-1.5 text-xl font-bold leading-snug text-slate-900 dark:text-white">
          {project.title}
        </h3>
      </div>

      <div className="flex-1 min-w-0 space-y-4">
        <p className="leading-relaxed text-slate-600 dark:text-slate-400">{project.shortDescription}</p>

        {project.problem && (
          <div>
            <p className={LABEL}>Problem</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{project.problem}</p>
          </div>
        )}

        <ul aria-label="Stack" className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-sm text-indigo-600 dark:text-cyan-400">
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        {project.tradeoff && (
          <div>
            <p className={LABEL}>Trade-off / result</p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{project.tradeoff}</p>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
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
