import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Eye, GitFork, RefreshCw, Star } from 'lucide-react';
import { GitHubMark } from './BrandIcons';
import { ProjectVisual } from './ProjectVisual';
import type { ProjectItem } from '../data/portfolioData';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
  fork: boolean;
}

const LANGUAGE_DOT_COLORS: Record<string, string> = {
  TypeScript: 'bg-blue-400',
  JavaScript: 'bg-amber-300',
  Python: 'bg-sky-400',
  'C++': 'bg-violet-400',
  C: 'bg-slate-400',
  HTML: 'bg-orange-400',
  CSS: 'bg-indigo-400',
  Java: 'bg-rose-400',
};

function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

interface ProjectsSectionProps {
  projects: ProjectItem[];
  githubProfileUrl: string;
  onSelectProject: (project: ProjectItem) => void;
}

type ProjectFilter = 'all' | 'concept' | 'live';

export function ProjectsSection({
  projects,
  githubProfileUrl,
  onSelectProject,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [reposLoading, setReposLoading] = useState(true);
  const [reposError, setReposError] = useState<string | null>(null);

  const loadRepos = useCallback(async () => {
    setReposLoading(true);
    setReposError(null);
    try {
      const response = await fetch('/api/github/repos');
      const payload = (await response.json().catch(() => ({}))) as {
        repos?: GitHubRepo[];
        error?: string;
      };
      if (!response.ok || !Array.isArray(payload.repos)) {
        setReposError(payload.error || 'Could not load public repositories right now.');
        setRepos([]);
        return;
      }
      setRepos(payload.repos);
    } catch {
      setReposError('Unable to reach GitHub right now.');
      setRepos([]);
    } finally {
      setReposLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRepos();
  }, [loadRepos]);

  const filteredProjects = projects.filter((project) => {
    if (filter === 'concept') return project.statusLabel === 'Platform Concept';
    if (filter === 'live') return project.statusLabel === 'Live Web Application';
    return true;
  });

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header & Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-7 sm:pb-8">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-blue-400">
              03. Featured Projects
            </p>
            <h2
              id="projects-heading"
              className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-slate-50 leading-[1.12]"
            >
              Selected builds &amp; platform concepts.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Practical explorations in real-time web communication, structured filtering workflows,
              and clean frontend engineering.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0A0E17] border border-white/[0.08] self-start md:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All Work' },
                { id: 'concept', label: 'Platform Concepts' },
                { id: 'live', label: 'Live Web' },
              ] as { id: ProjectFilter; label: string }[]
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {filteredProjects.map((project, index) => {
            const isFlagship = filter === 'all' && index === 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: 'easeOut' }}
                className={`group rounded-2xl surface-card surface-card-interactive overflow-hidden hover:-translate-y-1 ${
                  isFlagship
                    ? 'lg:col-span-12 grid grid-cols-1 lg:grid-cols-12'
                    : filteredProjects.length === 1
                    ? 'lg:col-span-12 grid grid-cols-1 lg:grid-cols-12'
                    : 'lg:col-span-6 flex flex-col'
                }`}
              >
                {/* Clickable Visual Preview */}
                <div
                  className={
                    isFlagship || filteredProjects.length === 1
                      ? 'lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/[0.07]'
                      : 'border-b border-white/[0.07]'
                  }
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="block text-left w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                    aria-label={`Inspect architecture and details for ${project.title}`}
                  >
                    <ProjectVisual
                      type={project.visualType}
                      title={project.title}
                      featured={isFlagship || filteredProjects.length === 1}
                    />
                  </button>
                </div>

                {/* Card Content */}
                <div
                  className={`p-6 sm:p-7 flex flex-col justify-between space-y-5 ${
                    isFlagship || filteredProjects.length === 1 ? 'lg:col-span-5' : 'flex-1'
                  }`}
                >
                  <div className="space-y-2.5">
                    {/* Quiet 1-line unboxed text kicker with editorial index */}
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-blue-400 font-semibold whitespace-nowrap">
                          {project.statusLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{project.subtitle}</span>
                      </div>
                      <span className="font-mono text-slate-500 tabular-nums shrink-0">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-50 group-hover:text-blue-200 transition-colors duration-150">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-slate-300/95 leading-relaxed">
                      {project.description}
                    </p>

                    {(isFlagship || filteredProjects.length === 1) && (
                      <ul className="pt-1 space-y-1.5 text-xs sm:text-[13px] text-slate-400">
                        {project.highlights.slice(0, 2).map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="text-blue-400 font-mono select-none" aria-hidden="true">
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Clean Unboxed Technology Stack */}
                    <div className="pt-2">
                      <p className="font-mono text-xs text-slate-400 leading-relaxed">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-5 border-t border-white/[0.07] flex flex-wrap items-center gap-3">
                    {project.liveUrl && project.liveUrl !== '#home' ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-lg shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22)] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <span>{project.primaryActionLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-lg shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22)] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {project.liveUrl === '#home'
                            ? 'Inspect Live Spec'
                            : project.primaryActionLabel === 'Live Demo'
                            ? 'Preview Concept'
                            : project.primaryActionLabel}
                        </span>
                      </button>
                    )}

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-200 bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <GitHubMark className="w-3.5 h-3.5" />
                        <span>{project.secondaryActionLabel}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-300 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.09] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <GitHubMark className="w-3.5 h-3.5" />
                        <span>{project.secondaryActionLabel}</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Live Public Repositories from GitHub */}
        <div className="mt-12 pt-10 border-t border-white/[0.07] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wide text-blue-400">
                Open-Source Activity
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-50">
                Latest public repositories on GitHub.
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Synced directly from{' '}
                <a
                  href={githubProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-blue-300 underline decoration-white/20 underline-offset-4 transition-colors"
                >
                  @Barnan2008
                </a>
                .
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => void loadRepos()}
                disabled={reposLoading}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.09] rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${reposLoading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Refresh</span>
              </button>
              <a
                href={githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-100 bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.12] hover:border-blue-400/40 rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <GitHubMark className="w-3.5 h-3.5" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          {reposLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  aria-hidden="true"
                  className="rounded-xl surface-card p-5 space-y-3 animate-pulse"
                >
                  <div className="h-4 w-2/3 rounded bg-white/[0.08]" />
                  <div className="h-3 w-full rounded bg-white/[0.05]" />
                  <div className="h-3 w-4/5 rounded bg-white/[0.05]" />
                  <div className="pt-2 flex items-center gap-3">
                    <div className="h-3 w-16 rounded bg-white/[0.06]" />
                    <div className="h-3 w-12 rounded bg-white/[0.06]" />
                  </div>
                </div>
              ))}
            </div>
          ) : reposError ? (
            <div className="rounded-xl surface-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-300">{reposError}</p>
              <button
                type="button"
                onClick={() => void loadRepos()}
                className="self-start sm:self-auto px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap"
              >
                Retry
              </button>
            </div>
          ) : repos.length === 0 ? (
            <div className="rounded-xl surface-card p-6 text-sm text-slate-400">
              No public repositories published yet on GitHub. Check back soon or visit{' '}
              <a
                href={githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
              >
                github.com/Barnan2008
              </a>
              .
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {repos.map((repo, idx) => (
                <motion.a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: idx * 0.04, ease: 'easeOut' }}
                  className="group rounded-xl surface-card surface-card-interactive p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-mono text-sm font-semibold text-slate-100 group-hover:text-blue-300 transition-colors truncate">
                        {repo.name}
                      </p>
                      <ArrowUpRight
                        className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-150"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-[11px] text-slate-400 font-mono tabular-nums">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5 text-slate-300">
                          <span
                            aria-hidden="true"
                            className={`w-2 h-2 rounded-full ${
                              LANGUAGE_DOT_COLORS[repo.language] || 'bg-slate-400'
                            }`}
                          />
                          <span>{repo.language}</span>
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3 h-3 text-slate-500" aria-hidden="true" />
                        {repo.stargazersCount}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="w-3 h-3 text-slate-500" aria-hidden="true" />
                        {repo.forksCount}
                      </span>
                    </div>
                    <span className="text-slate-500">{formatRelativeDate(repo.updatedAt)}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
