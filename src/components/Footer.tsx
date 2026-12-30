import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useCairoTime } from '../hooks/useCairoTime';
import type { SoundKind } from '../hooks/useSound';

interface FooterProps {
  onOpenCv: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  playSound: (kind?: SoundKind) => void;
}

export function Footer({
  onOpenCv,
  onCopyEmail,
  emailCopied,
  soundEnabled,
  onToggleSound,
  playSound,
}: FooterProps) {
  const { timeString, offsetLabel, tzShort } = useCairoTime();

  return (
    <footer className="no-print border-t pt-14 pb-24" style={{ borderColor: 'var(--border)' }}>
      <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
            05 / Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Looking for a{' '}
            <span className="font-serif-accent font-normal italic">sharp intern</span>{' '}
            or project collaborator?
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            I’m currently studying Computer Science at Cairo University and actively open to software engineering internships, frontend/mobile work, and creative technical builds.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() => playSound('tick')}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--text)',
                color: 'var(--bg)',
              }}
            >
              <Mail className="h-3.5 w-3.5" />
              Email Mostafa
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text)',
              }}
            >
              {emailCopied ? <Check className="h-3.5 w-3.5" style={{ color: 'var(--emerald)' }} /> : <Copy className="h-3.5 w-3.5" />}
              {emailCopied ? 'Copied!' : PROFILE.email}
            </button>

            <button
              type="button"
              onClick={() => {
                playSound('open');
                onOpenCv();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
              }}
            >
              <FileText className="h-3.5 w-3.5" />
              Printable CV
            </button>
          </div>
        </div>

        {/* Right: Human-presence telemetry & links */}
        <div
          className="rounded-2xl p-5"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
          }}
        >
          <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--border)' }}>
            <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-subtle)' }}>
              GIZA, EGYPT
            </span>
            <span className="font-mono-tech text-xs font-semibold tabular-nums">
              {timeString} {tzShort}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>Relative to you</span>
            <span className="font-mono-tech">{offsetLabel}</span>
          </div>

          <div className="mt-2 flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>Last updated</span>
            <span className="font-mono-tech">{PROFILE.lastUpdated}</span>
          </div>

          <div className="mt-2 flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>Tactile sound</span>
            <button
              type="button"
              onClick={onToggleSound}
              className="font-mono-tech cursor-pointer underline-offset-4 hover:underline"
              style={{ color: soundEnabled ? 'var(--accent)' : 'var(--text-muted)' }}
            >
              [{soundEnabled ? 'On' : 'Off'}]
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text)' }}
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text)' }}
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      <div
        className="font-mono-tech mt-10 flex flex-col justify-between gap-2 border-t pt-5 text-[11px] sm:flex-row"
        style={{ borderColor: 'var(--border)', color: 'var(--text-subtle)' }}
      >
        <span>© {new Date().getFullYear()} {PROFILE.name}. Built with precision &amp; curiosity.</span>
        <span>Press / anytime for command palette</span>
      </div>
    </footer>
  );
}
