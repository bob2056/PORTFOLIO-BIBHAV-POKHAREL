'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Layers } from 'lucide-react';
import { Project, ProjectCategory } from '@/types';
import { FALLBACK_PROJECTS } from '@/lib/utils';
import { ProjectCard } from './ProjectCard';

interface ProjectsProps {
  projects?: Project[];
  title?: string;
  showViewAll?: boolean;
  showViewAllButton?: boolean;
}

const CATEGORIES: (ProjectCategory | 'All')[] = ['All', 'Full Stack', 'AI/ML'];

export const Projects: React.FC<ProjectsProps> = ({
  projects = FALLBACK_PROJECTS,
  title = 'Featured Projects',
  showViewAll = true,
  showViewAllButton,
}) => {
  const isViewAllVisible = showViewAllButton !== undefined ? showViewAllButton : showViewAll;
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'All'>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-14 border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="heading-section text-fg">
            {title}
          </h2>
          {isViewAllVisible && (
            <Link href="/projects" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">
              Explore All Projects
            </Link>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`min-h-11 px-4 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border ${
                  isActive
                    ? 'bg-accent text-accent-contrast border-accent'
                    : 'bg-card/80 text-fg-muted border-line hover:text-fg hover:border-line-strong'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-line">
            <Layers className="w-10 h-10 text-fg-muted mx-auto mb-3" />
            <p className="text-base font-medium text-fg-muted">
              No projects found in category &quot;{selectedCategory}&quot;.
            </p>
            <p className="text-sm text-fg-muted mt-1">
              Select another category or view all projects.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project._id || project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
