'use client';

import React, { useState, useEffect } from 'react';
import {
  Github,
  Star,
  GitFork,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import api from '@/lib/axios';
import { GitHubRepo } from '@/types';
import { FALLBACK_GITHUB_REPOS, formatDate } from '@/lib/utils';

interface GitHubProjectsProps {
  initialRepos?: GitHubRepo[];
  limit?: number;
}

export const GitHubProjects: React.FC<GitHubProjectsProps> = ({
  initialRepos = FALLBACK_GITHUB_REPOS,
  limit,
}) => {
  const [repos, setRepos] = useState<GitHubRepo[]>(initialRepos);
  const [loading, setLoading] = useState<boolean>(!initialRepos || initialRepos.length === 0);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchRepos = async () => {
      try {
        const res = await api.get('/github/repos');
        if (res.data?.success && Array.isArray(res.data.data)) {
          if (isMounted) {
            setRepos(res.data.data);
          }
        }
      } catch (err) {
        console.warn('Backend GitHub API unavailable, utilizing fallback repos:', err);
        if (isMounted) {
          setError('Backend offline or rate-limited; showing cached repositories.');
          setRepos(FALLBACK_GITHUB_REPOS);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchRepos();
    return () => {
      isMounted = false;
    };
  }, []);

  // Extract unique languages
  const languages = [
    'All',
    ...Array.from(
      new Set(
        repos
          .map((r) => r.language)
          .filter((lang): lang is string => Boolean(lang))
      )
    ),
  ];

  const filteredRepos =
    selectedLanguage === 'All'
      ? repos
      : repos.filter((r) => r.language === selectedLanguage);

  return (
    <section id="github" className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-mono font-medium tracking-wider uppercase border border-line">
              <Github className="w-3.5 h-3.5" />
              <span>Open Source & Public Repositories</span>
            </div>
            <h2 className="heading-section text-fg">
              GitHub Activity
            </h2>
            <p className="text-fg-muted text-base sm:text-lg">
              Live public repositories fetched directly from GitHub (
              <span className="font-mono text-accent font-semibold">
                @bob2056
              </span>
              ).
            </p>
          </div>

          <a
            href="https://github.com/bob2056"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-11 px-5 rounded-xl border border-line bg-card text-sm font-semibold text-fg hover:text-accent hover:border-accent transition-all self-start md:self-auto shadow-sm"
          >
            <Github className="w-4 h-4" />
            <span>Follow on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Notice if fallback is used */}
        {error && (
          <div className="mb-8 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-warning text-xs flex items-center gap-2 font-mono">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Language Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {languages.map((lang) => {
            const isActive = selectedLanguage === lang;
            return (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                aria-pressed={isActive}
                className={`min-h-11 px-3.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border ${
                  isActive
                    ? 'bg-accent text-accent-contrast border-accent shadow-sm'
                    : 'bg-card/80 text-fg-muted border-line hover:text-fg hover:border-line-strong'
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-48 rounded-2xl border border-line bg-muted/50 animate-pulse p-6"
              />
            ))}
          </div>
        )}

        {/* Repositories Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRepos.slice(0, limit).map((repo) => (
              <a
                key={repo.id}
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col justify-between p-6 rounded-2xl border border-line/80 bg-card/70 transition-all duration-300 hover:border-accent/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-base font-bold text-fg font-mono group-hover:text-accent transition-colors break-all">
                      {repo.name}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-fg-muted group-hover:text-fg transition-colors shrink-0 mt-0.5" />
                  </div>

                  <p className="text-xs sm:text-sm text-fg-muted line-clamp-3 leading-relaxed mb-4">
                    {repo.description || 'Public GitHub project repository.'}
                  </p>
                </div>

                <div className="pt-4 border-t border-line flex items-center justify-between text-xs text-fg-muted font-mono">
                  <div className="flex items-center gap-3">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                        <span>{repo.language}</span>
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-500" />
                      <span>{repo.stars}</span>
                    </span>

                    <span className="inline-flex items-center gap-1">
                      <GitFork className="w-3.5 h-3.5" />
                      <span>{repo.forks}</span>
                    </span>
                  </div>

                  {repo.updatedAt && (
                    <span className="text-[11px] text-fg-muted">
                      {formatDate(repo.updatedAt)}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
