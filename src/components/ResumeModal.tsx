import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { FLAGSHIP_PROJECTS, PROFILE, SKILL_GROUPS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Printable Curriculum Vitae"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="no-print absolute inset-0 bg-black/65 backdrop-blur-sm"
      />

      {/* Modal Wrapper */}
      <div className="print-only-cv relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border bg-white text-zinc-900 shadow-2xl">
        {/* Non-print Action Bar */}
        <div className="no-print flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-5 py-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold text-zinc-800">
              PRINTABLE CV // A4 READY
            </p>
            <p className="text-[11px] text-zinc-500">
              Includes full contact details for recruiters &amp; PDF export
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="overflow-y-auto px-6 py-7 sm:px-10 sm:py-9">
          {/* Header */}
          <header className="border-b-2 border-zinc-900 pb-4 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
              {PROFILE.name}
            </h1>
            <p className="mt-0.5 text-sm italic text-zinc-600">
              {PROFILE.role}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-zinc-700">
              <span>{PROFILE.email}</span>
              {/* Phone included STRICTLY inside Printable CV only */}
              <span>{PROFILE.cvOnlyPhone}</span>
              <span>{PROFILE.location}</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-2 hover:underline"
              >
                github.com/{PROFILE.githubHandle}
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-2 hover:underline"
              >
                linkedin.com/in/mostafa-mahmoud-670481252
              </a>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              Professional Summary
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-700">
              {PROFILE.summaryForCv}
            </p>
          </section>

          {/* Education */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              Education
            </h2>
            <div className="mt-2 flex items-baseline justify-between gap-4 text-xs">
              <div>
                <p className="font-semibold text-zinc-900">{PROFILE.faculty}</p>
                <p className="italic text-zinc-600">{PROFILE.university}</p>
              </div>
              <div className="text-right text-zinc-600">
                <p className="font-medium text-zinc-800">{PROFILE.educationPeriod}</p>
                <p>{PROFILE.location}</p>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              Selected Projects
            </h2>
            <div className="mt-2.5 space-y-3.5">
              {FLAGSHIP_PROJECTS.map((project) => (
                <div key={project.id} className="text-xs">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-semibold text-zinc-950">
                      {project.title}{' '}
                      <span className="font-normal italic text-zinc-600">
                        — {project.role}
                      </span>
                    </p>
                    <span className="shrink-0 text-zinc-600">{project.period}</span>
                  </div>
                  <p className="mt-0.5 font-mono-tech text-[10px] text-zinc-500">
                    Stack: {project.stack.join(', ')}
                  </p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-zinc-700">
                    {project.ownership.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              Experience
            </h2>
            {PROFILE.experienceForCv.map((exp) => (
              <div key={exp.title} className="mt-2 text-xs">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-semibold text-zinc-900">
                    {exp.title}{' '}
                    <span className="font-normal italic text-zinc-600">· {exp.place}</span>
                  </p>
                  <span className="text-zinc-600">{exp.period}</span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-zinc-700">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Skills & Languages */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              Skills &amp; Languages
            </h2>
            <div className="mt-2 space-y-1.5 text-xs text-zinc-700">
              {SKILL_GROUPS.map((g) => (
                <p key={g.category}>
                  <strong className="text-zinc-900">{g.category}:</strong>{' '}
                  {g.items.join(', ')}
                </p>
              ))}
              <p>
                <strong className="text-zinc-900">Languages:</strong>{' '}
                {PROFILE.spokenLanguages.map((l) => `${l.name} (${l.level})`).join(' · ')}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
