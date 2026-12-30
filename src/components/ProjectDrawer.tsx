import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Play,
  Terminal,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import type { SoundKind } from '../hooks/useSound';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  quietMode: boolean;
  onClose: () => void;
  onLaunchDemo: (demo: 'voidstrike' | 'atm') => void;
  playSound: (kind?: SoundKind) => void;
}

export function ProjectDrawer({
  project,
  quietMode,
  onClose,
  onLaunchDemo,
  playSound,
}: ProjectDrawerProps) {
  const [tab, setTab] = useState<'overview' | 'inspect'>('overview');

  useEffect(() => {
    setTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="no-print fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l p-5 sm:p-7"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
            }}
          >
            {/* Sticky Header */}
            <div className="flex items-start justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-tech text-xs" style={{ color: 'var(--accent)' }}>
                    PROJECT {project.index}
                  </span>
                  <span className="font-mono-tech text-xs" style={{ color: 'var(--text-subtle)' }}>
                    · {project.period}
                  </span>
                </div>
                <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                  {project.title}
                </h2>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {project.role} · {project.teamInfo}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound('tick');
                  onClose();
                }}
                aria-label="Close case study"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visual Header */}
            <div className="mt-5">
              <ProjectVisual visualType={project.visualType} quietMode={quietMode} />
            </div>

            {/* Metrics Strip */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-subtle)' }}>
                    {m.label}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold sm:text-sm">{m.value}</div>
                </div>
              ))}
            </div>

            {/* Overview vs Blueprint Inspect Tabs */}
            <div
              className="mt-5 flex rounded-xl p-1"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  playSound('switch');
                  setTab('overview');
                }}
                className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: tab === 'overview' ? 'var(--bg-elevated)' : 'transparent',
                  color: tab === 'overview' ? 'var(--text)' : 'var(--text-muted)',
                }}
              >
                <Layers className="h-3.5 w-3.5" />
                Case Study
              </button>
              <button
                type="button"
                onClick={() => {
                  playSound('switch');
                  setTab('inspect');
                }}
                className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: tab === 'inspect' ? 'var(--bg-elevated)' : 'transparent',
                  color: tab === 'inspect' ? 'var(--text)' : 'var(--text-muted)',
                }}
              >
                <Cpu className="h-3.5 w-3.5" />
                Blueprint Inspect
              </button>
            </div>

            {tab === 'overview' ? (
              <div className="mt-5 space-y-5 text-sm">
                <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {project.summary}
                </p>

                <div>
                  <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-subtle)' }}>
                    What I Owned
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {project.ownership.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-subtle)' }}>
                    Key Outcomes
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {project.impact.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-subtle)' }}>
                    Tech Stack
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded-lg px-2.5 py-1 text-[11px]"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          border: '1px solid var(--border)',
                          color: 'var(--text)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Blueprint Inspect View */
              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold">{project.architectureTitle}</h3>
                  <span className="font-mono-tech text-[10px]" style={{ color: 'var(--accent)' }}>
                    SCHEMATIC // 4 STAGES
                  </span>
                </div>

                <div className="space-y-3">
                  {project.architectureSteps.map((step, i) => (
                    <div
                      key={step.label}
                      className="relative rounded-xl p-3.5"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="font-mono-tech flex h-5 w-5 items-center justify-center rounded-md text-[10px] font-semibold"
                            style={{
                              backgroundColor: 'var(--accent-soft)',
                              color: 'var(--accent)',
                            }}
                          >
                            0{i + 1}
                          </span>
                          <span className="text-sm font-semibold">{step.label}</span>
                        </div>
                        <span
                          className="font-mono-tech rounded-full px-2 py-0.5 text-[10px]"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            color: 'var(--text-muted)',
                            border: '1px solid var(--border)',
                          }}
                        >
                          {step.tag}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Footer */}
            <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t pt-5" style={{ borderColor: 'var(--border)' }}>
              {project.interactiveDemo && (
                <button
                  type="button"
                  onClick={() => {
                    playSound('open');
                    onLaunchDemo(project.interactiveDemo!);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  {project.interactiveDemo === 'voidstrike' ? (
                    <Play className="h-3.5 w-3.5" />
                  ) : (
                    <Terminal className="h-3.5 w-3.5" />
                  )}
                  {project.interactiveDemo === 'voidstrike'
                    ? 'Play Mini VoidStrike'
                    : 'Launch ATM CLI Simulator'}
                </button>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--text)',
                    color: 'var(--bg)',
                  }}
                >
                  Open Live App
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text)',
                  }}
                >
                  <Github className="h-3.5 w-3.5" />
                  View Source
                </a>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
