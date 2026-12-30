import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, LayoutGrid, List, Play, Terminal } from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import type { SoundKind } from '../hooks/useSound';
import { ProjectVisual } from './ProjectVisual';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'Games', 'Systems'];

interface WorkExplorerProps {
  quietMode: boolean;
  onSelectProject: (project: ProjectItem) => void;
  onLaunchDemo: (demo: 'voidstrike' | 'atm') => void;
  playSound: (kind?: SoundKind) => void;
}

export function WorkExplorer({
  quietMode,
  onSelectProject,
  onLaunchDemo,
  playSound,
}: WorkExplorerProps) {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const effectiveView = quietMode ? 'list' : viewMode;

  const filtered =
    category === 'All'
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.category === category);

  const countFor = (cat: ProjectCategory) =>
    cat === 'All'
      ? FLAGSHIP_PROJECTS.length
      : FLAGSHIP_PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section id="work" className="scroll-mt-24 py-14 sm:py-20">
      {/* Header + Controls (inspired by directoryyy.com) */}
      <div className="flex flex-col justify-between gap-4 border-b pb-6 md:flex-row md:items-end" style={{ borderColor: 'var(--border)' }}>
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
            01 / Selected Work
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
            Projects built with{' '}
            <span className="font-serif-accent font-normal italic">real ownership.</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filters with counts */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-full p-1"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
            }}
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playSound('tick');
                    setCategory(cat);
                  }}
                  className="cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-all"
                  style={{
                    backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                    color: active ? 'var(--text)' : 'var(--text-muted)',
                  }}
                >
                  {cat}{' '}
                  <span className="font-mono-tech ml-0.5 text-[10px] opacity-65">
                    {countFor(cat)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grid / List switcher (hidden in Quiet mode where List is locked for speed) */}
          {!quietMode && (
            <div
              className="flex items-center rounded-full p-1"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  playSound('switch');
                  setViewMode('grid');
                }}
                aria-label="Visual grid view"
                aria-pressed={effectiveView === 'grid'}
                className="cursor-pointer rounded-full p-1.5 transition-colors"
                style={{
                  backgroundColor: effectiveView === 'grid' ? 'var(--bg-elevated)' : 'transparent',
                  color: effectiveView === 'grid' ? 'var(--text)' : 'var(--text-muted)',
                }}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  playSound('switch');
                  setViewMode('list');
                }}
                aria-label="Compact index list view"
                aria-pressed={effectiveView === 'list'}
                className="cursor-pointer rounded-full p-1.5 transition-colors"
                style={{
                  backgroundColor: effectiveView === 'list' ? 'var(--bg-elevated)' : 'transparent',
                  color: effectiveView === 'list' ? 'var(--text)' : 'var(--text-muted)',
                }}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* GRID VIEW */}
      {effectiveView === 'grid' ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              onClick={() => {
                playSound('open');
                onSelectProject(project);
              }}
              className="group surface-card flex cursor-pointer flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <ProjectVisual visualType={project.visualType} quietMode={quietMode} />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-subtle)' }}>
                      {project.index}
                    </span>
                    {project.badges.map((badge) => (
                      <span
                        key={badge}
                        className="font-mono-tech rounded-full px-2 py-0.5 text-[10px]"
                        style={{
                          backgroundColor:
                            badge === 'Live' || badge === 'Playable Here' || badge === 'Interactive Demo'
                              ? 'var(--accent-soft)'
                              : 'var(--bg-subtle)',
                          color:
                            badge === 'Live' || badge === 'Playable Here' || badge === 'Interactive Demo'
                              ? 'var(--accent)'
                              : 'var(--text-muted)',
                        }}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono-tech shrink-0 text-[11px]" style={{ color: 'var(--text-subtle)' }}>
                    {project.period}
                  </span>
                </div>

                <h3 className="mt-3 flex items-center justify-between gap-2 text-xl font-bold tracking-tight">
                  <span>{project.title}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: 'var(--text-muted)' }}
                  />
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {project.tagline}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-md px-2 py-0.5 text-[10px]"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {project.interactiveDemo && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        playSound('open');
                        onLaunchDemo(project.interactiveDemo!);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-contrast)',
                      }}
                    >
                      {project.interactiveDemo === 'voidstrike' ? (
                        <Play className="h-3 w-3" />
                      ) : (
                        <Terminal className="h-3 w-3" />
                      )}
                      {project.interactiveDemo === 'voidstrike' ? 'Play' : 'Try CLI'}
                    </button>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${project.shortTitle} live deployment`}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text)',
                      }}
                    >
                      Live <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${project.shortTitle} on GitHub`}
                      className="flex h-7 w-7 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        /* COMPACT INDEX LIST VIEW (directoryyy.com & Quiet Mode fast-scan) */
        <div
          className="mt-6 divide-y rounded-2xl border"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          {filtered.map((project) => (
            <div
              key={project.id}
              onClick={() => {
                playSound('open');
                onSelectProject(project);
              }}
              className="group flex cursor-pointer flex-col justify-between gap-3 px-4 py-4 transition-colors sm:flex-row sm:items-center sm:px-5"
              style={{ borderColor: 'var(--border)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-subtle)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
                <span className="font-mono-tech mt-0.5 text-xs sm:mt-0" style={{ color: 'var(--text-subtle)' }}>
                  {project.index}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold tracking-tight">{project.title}</h3>
                    <span
                      className="font-mono-tech rounded-full px-2 py-0.5 text-[10px]"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                    >
                      {project.role}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs" style={{ color: 'var(--text-muted)' }}>
                    {project.tagline}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 pl-7 sm:pl-0">
                <span className="font-mono-tech hidden text-[11px] lg:inline" style={{ color: 'var(--text-subtle)' }}>
                  {project.period}
                </span>
                {project.interactiveDemo && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      playSound('open');
                      onLaunchDemo(project.interactiveDemo!);
                    }}
                    className="cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    {project.interactiveDemo === 'voidstrike' ? 'Play' : 'CLI'}
                  </button>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                    style={{ border: '1px solid var(--border)', color: 'var(--text)' }}
                  >
                    Live
                  </a>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--accent)' }}>
                  Inspect
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
