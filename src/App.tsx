import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Sparkles,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, PROFILE, type ProjectItem } from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import { useSound } from './hooks/useSound';
import { TopDock } from './components/TopDock';
import { HeroLanyard } from './components/HeroLanyard';
import { WorkExplorer } from './components/WorkExplorer';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ChangelogSkills } from './components/ChangelogSkills';
import { CommandPalette } from './components/CommandPalette';
import { SurpriseLab, type ActiveDemo } from './components/SurpriseLab';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound, play } = useSound();

  const [quietMode, setQuietMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeDemo, setActiveDemo] = useState<ActiveDemo>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = useCallback(() => {
    play('switch');
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2000);
  }, [play]);

  const handleSurpriseProject = useCallback(() => {
    const others = FLAGSHIP_PROJECTS.filter((p) => p.id !== selectedProject?.id);
    const pool = others.length ? others : FLAGSHIP_PROJECTS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSelectedProject(pick);
  }, [selectedProject?.id]);

  // Global keyboard shortcuts: "/" or Cmd/Ctrl + K opens Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        play('open');
        setPaletteOpen((v) => !v);
        return;
      }

      if (e.key === '/' && !isTyping && !activeDemo && !cvOpen) {
        e.preventDefault();
        play('open');
        setPaletteOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDemo, cvOpen, play]);

  return (
    <div
      id="top"
      className={`relative min-h-screen transition-colors ${quietMode ? '' : 'cad-canvas'}`}
    >
      {/* Subtle tactile grain overlay (disabled in Quiet mode) */}
      {!quietMode && <div className="grain-overlay no-print" aria-hidden="true" />}

      {/* Top Floating Dock */}
      <TopDock
        theme={theme}
        onToggleTheme={toggleTheme}
        quietMode={quietMode}
        onToggleQuiet={() => setQuietMode((q) => !q)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenCv={() => setCvOpen(true)}
        playSound={play}
      />

      {/* Main Content Container */}
      <main className="no-print mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* HERO STAGE */}
        <section className="relative pt-10 pb-14 sm:pt-16 sm:pb-20">
          {/* Subtle CAD Coordinate Header (Loud mode only) */}
          {!quietMode && (
            <div
              className="font-mono-tech mb-6 flex flex-wrap items-center justify-between gap-2 border-b pb-3 text-[10px] uppercase tracking-widest"
              style={{ borderColor: 'var(--border)', color: 'var(--text-subtle)' }}
            >
              <span>SPEC 00 // PORTFOLIO WORKBENCH · {theme === 'dark' ? 'MATTE OBSIDIAN' : 'GALLERY PAPER'}</span>
              <span className="hidden sm:inline">30.0131° N, 31.2089° E · GIZA</span>
            </div>
          )}

          <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
            {/* Left Editorial Masthead */}
            <motion.div
              initial={quietMode ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="pt-2 lg:pt-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--emerald)' }}
                />
                <span>{PROFILE.availability}</span>
                <span style={{ color: 'var(--text-subtle)' }}>·</span>
                <span className="font-mono-tech text-[11px]">{PROFILE.university}</span>
              </div>

              <h1 className="mt-6 text-4xl leading-[1.06] font-bold tracking-tight sm:text-6xl">
                {PROFILE.heroHeadlinePrefix}{' '}
                <span
                  className="font-serif-accent block font-normal italic sm:inline"
                  style={{ color: 'var(--accent)' }}
                >
                  {PROFILE.heroHeadlineItalic}
                </span>
              </h1>

              <p
                className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
                style={{ color: 'var(--text-muted)' }}
              >
                {PROFILE.heroSubcopy}
              </p>

              {/* Primary CTA Strip */}
              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                <a
                  href="#work"
                  onClick={() => play('tick')}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 sm:text-sm"
                  style={{
                    backgroundColor: 'var(--text)',
                    color: 'var(--bg)',
                  }}
                >
                  Explore Selected Work
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    play('open');
                    setCvOpen(true);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text)',
                  }}
                >
                  <FileText className="h-3.5 w-3.5" />
                  Printable CV
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium transition-colors sm:text-sm"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2.5 text-xs font-medium transition-colors"
                  style={{
                    color: 'var(--text-muted)',
                  }}
                >
                  {emailCopied ? (
                    <Check className="h-3.5 w-3.5" style={{ color: 'var(--emerald)' }} />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {emailCopied ? 'Copied Email' : PROFILE.email}
                </button>
              </div>

              {/* Quick Proof Strip */}
              <div
                className="mt-10 grid grid-cols-3 gap-4 border-t pt-6 sm:max-w-lg"
                style={{ borderColor: 'var(--border)' }}
              >
                <div>
                  <div className="font-mono-tech text-lg font-bold">4</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Flagship builds
                  </div>
                </div>
                <div>
                  <div className="font-mono-tech text-lg font-bold">2</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Playable in-browser demos
                  </div>
                </div>
                <div>
                  <div className="font-mono-tech text-lg font-bold">2023–</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Cairo Univ. CS
                  </div>
                </div>
              </div>

              {/* Quiet-mode hint */}
              {quietMode && (
                <div
                  className="mt-6 inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    Quiet Mode active for rapid scanning. Switch to <strong>Loud</strong> in the top bar for the physics pass &amp; interactive lab.
                  </span>
                </div>
              )}
            </motion.div>

            {/* Right: Physics-Interactive Hanging Press Pass */}
            <HeroLanyard
              quietMode={quietMode}
              onOpenCv={() => setCvOpen(true)}
              onCopyEmail={handleCopyEmail}
              emailCopied={emailCopied}
              playSound={play}
            />
          </div>
        </section>

        {/* 01 / SELECTED WORK */}
        <WorkExplorer
          quietMode={quietMode}
          onSelectProject={(project) => setSelectedProject(project)}
          onLaunchDemo={(demo) => setActiveDemo(demo)}
          playSound={play}
        />

        {/* 02-04 / CHANGELOG, CAPABILITIES & LABS */}
        <ChangelogSkills />

        {/* 05 / FOOTER */}
        <Footer
          onOpenCv={() => setCvOpen(true)}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          playSound={play}
        />
      </main>

      {/* OVERLAYS */}
      <ProjectDrawer
        project={selectedProject}
        quietMode={quietMode}
        onClose={() => setSelectedProject(null)}
        onLaunchDemo={(demo) => {
          setSelectedProject(null);
          setActiveDemo(demo);
        }}
        playSound={play}
      />

      <SurpriseLab
        activeDemo={activeDemo}
        quietMode={quietMode}
        onSetDemo={(demo) => setActiveDemo(demo)}
        onSurpriseProject={handleSurpriseProject}
        playSound={play}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        quietMode={quietMode}
        onToggleQuiet={() => setQuietMode((q) => !q)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onSelectProject={(p) => setSelectedProject(p)}
        onLaunchDemo={(d) => setActiveDemo(d)}
        onOpenCv={() => setCvOpen(true)}
        onCopyEmail={handleCopyEmail}
        playSound={play}
      />

      <ResumeModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}

export default App;
