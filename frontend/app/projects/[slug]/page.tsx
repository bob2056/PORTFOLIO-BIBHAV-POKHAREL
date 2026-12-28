import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { FALLBACK_PROJECTS, formatDate } from '@/lib/utils';
import { Project } from '@/types';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectImage } from '@/components/ProjectImage';
import { API_URL } from '@/lib/apiUrl';

interface ProjectDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function getProject(slug: string): Promise<Project | null> {

  try {
    const res = await fetch(`${API_URL}/projects/${slug}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(1500),
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.success && data?.data) {
        return data.data;
      }
    }
  } catch {
    console.warn(`Backend API unavailable fetching slug ${slug}, checking fallbacks.`);
  }

  // Fallback to static data
  const fallback = FALLBACK_PROJECTS.find((p) => p.slug === slug);
  return fallback || null;
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return {
      title: 'Project Not Found | Bibhav Pokharel',
    };
  }

  return {
    title: `${project.title} | Projects | Bibhav Pokharel`,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: [project.image || '/project-placeholder.jpg'],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  // Related projects
  const relatedProjects = FALLBACK_PROJECTS.filter(
    (p) => p.slug !== project.slug
  ).slice(0, 2);

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-fg-muted hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        {/* Project Header */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-md text-xs font-mono font-semibold bg-accent/10 text-accent border border-accent/20">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-mono font-semibold bg-card text-warning border border-amber-500/40">
                <Sparkles className="w-3.5 h-3.5" />
                Featured Project
              </span>
            )}
            {project.createdAt && (
              <span className="text-xs text-fg-muted font-mono">
                {formatDate(project.createdAt)}
              </span>
            )}
          </div>

          <h1 className="heading-section text-fg">
            {project.title}
          </h1>

          <p className="text-lg text-fg-muted leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-line/80 bg-muted mb-12">
          <ProjectImage
            key={project.image}
            src={project.image}
            title={project.title}
            technologies={project.technologies}
            repoUrl={project.githubUrl}
            sizes="(max-width: 1024px) 100vw, 960px"
            preload
          />
        </div>

        {(project.problem || project.tradeoff) && (
          <dl className="mb-12 grid gap-6 sm:grid-cols-2">
            {[
              ['Problem', project.problem],
              ['Trade-off / result', project.tradeoff],
            ].map(([term, text]) =>
              text ? (
                <div key={term} className="rounded-xl border border-line p-5">
                  <dt className="text-xs font-mono uppercase tracking-wider text-fg-muted">{term}</dt>
                  <dd className="mt-2 text-sm text-fg-muted">{text}</dd>
                </div>
              ) : null,
            )}
          </dl>
        )}

        {/* Action Links & Tech Stack Bar */}
        <div className="p-6 sm:p-8 rounded-3xl border border-line/80 bg-card/70 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2">
            <span className="text-xs font-mono text-fg-muted uppercase tracking-wider block">
              Technologies Used
            </span>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-muted text-fg border border-line"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-11 px-5 rounded-xl border border-line bg-card text-fg text-sm font-semibold hover:border-line-strong transition-colors shadow-sm"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-11 px-5 rounded-xl font-semibold text-sm bg-accent text-accent-contrast hover:opacity-95 transition-opacity"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Detailed Narrative */}
        <div className="prose dark:prose-invert max-w-none space-y-6 text-fg-muted leading-relaxed mb-16 p-8 rounded-3xl border border-line/80 bg-card/70">
          <h2 className="heading-sub text-fg border-b border-line pb-4">
            Architecture & Implementation Overview
          </h2>
          <div className="whitespace-pre-line text-base leading-relaxed">
            {project.fullDescription}
          </div>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div className="pt-12 border-t border-line">
            <h2 className="heading-sub text-fg mb-8">
              Explore Other Projects
            </h2>
            <div className="flex flex-col">
              {relatedProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
