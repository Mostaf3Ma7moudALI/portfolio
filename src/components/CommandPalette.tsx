import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Copy,
  FileText,
  Gamepad2,
  Github,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, PROFILE, type ProjectItem } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';
import type { SoundKind } from '../hooks/useSound';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  quietMode: boolean;
  onToggleQuiet: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectProject: (p: ProjectItem) => void;
  onLaunchDemo: (d: 'voidstrike' | 'atm') => void;
  onOpenCv: () => void;
  onCopyEmail: () => void;
  playSound: (kind?: SoundKind) => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  quietMode,
  onToggleQuiet,
  soundEnabled,
  onToggleSound,
  onSelectProject,
  onLaunchDemo,
  onOpenCv,
  onCopyEmail,
  playSound,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const projectActions: PaletteAction[] = FLAGSHIP_PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: p.category,
      icon: <Sparkles className="h-3.5 w-3.5" />,
      run: () => onSelectProject(p),
    }));

    return [
      ...projectActions,
      {
        id: 'demo-voidstrike',
        group: 'Interactive Lab',
        label: 'Play Mini VoidStrike (Arcade Canvas)',
        hint: 'Game',
        icon: <Gamepad2 className="h-3.5 w-3.5" />,
        run: () => onLaunchDemo('voidstrike'),
      },
      {
        id: 'demo-atm',
        group: 'Interactive Lab',
        label: 'Launch ATM CLI Simulator',
        hint: 'Terminal',
        icon: <Terminal className="h-3.5 w-3.5" />,
        run: () => onLaunchDemo('atm'),
      },
      {
        id: 'act-cv',
        group: 'Actions',
        label: 'Open Printable CV / Resume',
        hint: 'PDF / Print',
        icon: <FileText className="h-3.5 w-3.5" />,
        run: onOpenCv,
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: <Copy className="h-3.5 w-3.5" />,
        run: onCopyEmail,
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: `Open GitHub (@${PROFILE.githubHandle})`,
        hint: 'External',
        icon: <Github className="h-3.5 w-3.5" />,
        run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: `Open LinkedIn (${PROFILE.linkedinLabel})`,
        hint: 'External',
        icon: <Sparkles className="h-3.5 w-3.5" />,
        run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'pref-theme',
        group: 'Preferences',
        label: `Switch to ${theme === 'dark' ? 'Gallery Paper (Light)' : 'Matte Obsidian (Dark)'}`,
        hint: 'Theme',
        icon: theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />,
        run: onToggleTheme,
      },
      {
        id: 'pref-mode',
        group: 'Preferences',
        label: `Switch to ${quietMode ? 'Loud (Interactive)' : 'Quiet (Fast Index)'} Mode`,
        hint: 'Mode',
        icon: <Sparkles className="h-3.5 w-3.5" />,
        run: onToggleQuiet,
      },
      {
        id: 'pref-sound',
        group: 'Preferences',
        label: `${soundEnabled ? 'Mute' : 'Enable'} Tactile UI Sound Effects`,
        hint: soundEnabled ? 'On' : 'Off',
        icon: <Volume2 className="h-3.5 w-3.5" />,
        run: onToggleSound,
      },
    ];
  }, [
    theme,
    quietMode,
    soundEnabled,
    onSelectProject,
    onLaunchDemo,
    onOpenCv,
    onCopyEmail,
    onToggleTheme,
    onToggleQuiet,
    onToggleSound,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        playSound('switch');
        filtered[selectedIdx].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, selectedIdx, onClose, playSound]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="no-print fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="flex items-center gap-2.5 border-b px-4 py-3" style={{ borderColor: 'var(--border)' }}>
              <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--text-subtle)' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, play a demo, toggle theme..."
                className="w-full bg-transparent text-sm outline-none"
                style={{ color: 'var(--text)' }}
              />
              <kbd
                className="font-mono-tech rounded px-1.5 py-0.5 text-[10px]"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-subtle)',
                }}
              >
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                  No matching commands for “{query}”
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => {
                        playSound('switch');
                        item.run();
                        onClose();
                      }}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                        color: active ? 'var(--accent)' : 'var(--text)',
                      }}
                    >
                      <span className="flex items-center gap-2.5">
                        {item.icon}
                        <span className="font-medium">{item.label}</span>
                      </span>
                      <span
                        className="font-mono-tech text-[10px]"
                        style={{ color: active ? 'var(--accent)' : 'var(--text-subtle)' }}
                      >
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div
              className="font-mono-tech flex items-center justify-between border-t px-4 py-2 text-[10px]"
              style={{ borderColor: 'var(--border)', color: 'var(--text-subtle)' }}
            >
              <span>↑↓ Navigate · Enter Select</span>
              <span>Mostafa’s Workbench</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
