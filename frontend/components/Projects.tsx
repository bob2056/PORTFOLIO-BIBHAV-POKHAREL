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
    <section id="projects" className="py-14 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {title}
          </h2>
          {isViewAllVisible && (
            <Link href="/projects" className="inline-flex min-h-11 items-center text-sm font-semibold text-indigo-600 dark:text-cyan-400 hover:underline">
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
                    ? 'bg-indigo-600 text-white border-indigo-600 dark:bg-cyan-500 dark:text-slate-950 dark:border-cyan-500'
                    : 'bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
            <Layers className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <p className="text-base font-medium text-slate-700 dark:text-slate-300">
              No projects found in category &quot;{selectedCategory}&quot;.
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Select another category or view all projects.
            </p>
          </div>
        ) : (
          <div className="flex flex-col">
            {filteredProjects.map((project) => (
              <ProjectCard key={project._id || project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
