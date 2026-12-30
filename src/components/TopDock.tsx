import { Command, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';
import type { SoundKind } from '../hooks/useSound';

interface TopDockProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  quietMode: boolean;
  onToggleQuiet: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenPalette: () => void;
  onOpenCv: () => void;
  playSound: (kind?: SoundKind) => void;
}

export function TopDock({
  theme,
  onToggleTheme,
  quietMode,
  onToggleQuiet,
  soundEnabled,
  onToggleSound,
  onOpenPalette,
  onOpenCv,
  playSound,
}: TopDockProps) {
  return (
    <header className="no-print sticky top-3 z-30 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="surface-glass flex items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-4"
      >
        {/* Left: Monogram + section links */}
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href="#top"
            onClick={() => playSound('tick')}
            className="flex items-center gap-2 rounded-full px-1.5 py-0.5 text-sm font-semibold tracking-tight transition-opacity hover:opacity-80"
          >
            <span className="font-mono-tech text-[13px] font-semibold tracking-tight">
              {PROFILE.monogram}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--emerald)' }}
              title={PROFILE.availability}
            />
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {[
              { href: '#work', label: 'Work' },
              { href: '#changelog', label: 'Changelog' },
              { href: '#skills', label: 'Capabilities' },
              { href: '#labs', label: 'Labs' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => playSound('tick')}
                className="rounded-full px-2.5 py-1 text-xs font-medium transition-colors"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--text)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-subtle)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-muted)';
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                playSound('open');
                onOpenCv();
              }}
              className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text)';
                e.currentTarget.style.backgroundColor = 'var(--bg-subtle)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              CV
            </button>
          </div>
        </div>

        {/* Right: Quiet/Loud dial + Light/Dark + Sound + Command Palette */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Quiet <-> Loud Switch (inspired by portfolios.here) */}
          <div
            role="group"
            aria-label="Experience intensity mode"
            className="flex items-center rounded-full p-0.5 text-[11px] font-medium"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
            }}
          >
            <button
              type="button"
              onClick={() => {
                if (!quietMode) {
                  playSound('switch');
                  onToggleQuiet();
                }
              }}
              aria-pressed={quietMode}
              className="cursor-pointer rounded-full px-2.5 py-1 transition-all"
              style={{
                backgroundColor: quietMode ? 'var(--bg-elevated)' : 'transparent',
                color: quietMode ? 'var(--text)' : 'var(--text-muted)',
                boxShadow: quietMode ? '0 1px 4px rgba(0,0,0,0.16)' : 'none',
              }}
              title="Quiet mode: fast recruiter index & minimal typography"
            >
              Quiet
            </button>
            <button
              type="button"
              onClick={() => {
                if (quietMode) {
                  playSound('switch');
                  onToggleQuiet();
                }
              }}
              aria-pressed={!quietMode}
              className="cursor-pointer rounded-full px-2.5 py-1 transition-all"
              style={{
                backgroundColor: !quietMode ? 'var(--bg-elevated)' : 'transparent',
                color: !quietMode ? 'var(--text)' : 'var(--text-muted)',
                boxShadow: !quietMode ? '0 1px 4px rgba(0,0,0,0.16)' : 'none',
              }}
              title="Loud mode: physics lanyard, CAD blueprint & interactive lab"
            >
              Loud
            </button>
          </div>

          {/* Dual Theme Toggle */}
          <button
            type="button"
            onClick={() => {
              playSound('switch');
              onToggleTheme();
            }}
            aria-label={
              theme === 'dark' ? 'Switch to Gallery Paper light theme' : 'Switch to Matte Obsidian dark theme'
            }
            title={
              theme === 'dark' ? 'Theme: Matte Obsidian (click for Gallery Paper)' : 'Theme: Gallery Paper (click for Matte Obsidian)'
            }
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          {/* Optional UI Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute tactile UI clicks' : 'Enable tactile UI clicks'}
            title={soundEnabled ? 'Sound: On' : 'Sound: Off'}
            className="hidden h-8 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium transition-colors sm:flex"
            style={{
              backgroundColor: soundEnabled ? 'var(--accent-soft)' : 'var(--bg-subtle)',
              border: `1px solid ${soundEnabled ? 'var(--accent)' : 'var(--border)'}`,
              color: soundEnabled ? 'var(--accent)' : 'var(--text-muted)',
            }}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="font-mono-tech hidden lg:inline">
              {soundEnabled ? 'SFX' : 'OFF'}
            </span>
          </button>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={() => {
              playSound('open');
              onOpenPalette();
            }}
            aria-label="Open quick command palette"
            title="Press / or Cmd+K"
            className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-xs transition-colors"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
            }}
          >
            <Command className="h-3.5 w-3.5" />
            <kbd className="font-mono-tech text-[10px]">/</kbd>
          </button>
        </div>
      </nav>
    </header>
  );
}
