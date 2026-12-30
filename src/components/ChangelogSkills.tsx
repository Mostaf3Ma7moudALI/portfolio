import { ArrowUpRight, Globe, Wrench } from 'lucide-react';
import {
  CHANGELOG,
  LAB_EXPERIMENTS,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolio';

export function ChangelogSkills() {
  return (
    <>
      {/* 02 / Career Changelog */}
      <section id="changelog" className="scroll-mt-24 py-14 sm:py-20">
        <div className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
          <p className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
            02 / Career Changelog
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
            How the craft{' '}
            <span className="font-serif-accent font-normal italic">evolved.</span>
          </h2>
        </div>

        <div className="mt-8 space-y-0 divide-y" style={{ borderColor: 'var(--border)' }}>
          {CHANGELOG.map((item) => (
            <div
              key={item.version}
              className="grid gap-3 py-5 sm:grid-cols-[130px_1fr_auto] sm:items-baseline sm:gap-6"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex items-center gap-2 sm:block">
                <span
                  className="font-mono-tech text-xs font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  {item.version}
                </span>
                <p className="font-mono-tech text-[11px]" style={{ color: 'var(--text-subtle)' }}>
                  {item.date}
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {item.description}
                </p>
              </div>

              <span
                className="font-mono-tech w-fit rounded-full px-2.5 py-0.5 text-[10px]"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 03 / Capabilities Matrix */}
      <section id="skills" className="scroll-mt-24 py-14 sm:py-20">
        <div className="flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end" style={{ borderColor: 'var(--border)' }}>
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
              03 / Capabilities
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
              Tools, foundations &amp;{' '}
              <span className="font-serif-accent font-normal italic">craft.</span>
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
            }}
          >
            <Globe className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span>
              {PROFILE.spokenLanguages.map((l) => `${l.name} (${l.level.split(' ')[0]})`).join(' · ')}
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="surface-card rounded-2xl p-5"
            >
              <p className="font-mono-tech text-[10px] tracking-widest" style={{ color: 'var(--text-subtle)' }}>
                {group.code}
              </p>
              <h3 className="mt-1 text-base font-bold tracking-tight">{group.category}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="font-mono-tech rounded-lg px-2.5 py-1 text-[11px]"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Hands-on local troubleshooting callout (directly grounded in CV) */}
        <div
          className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:px-5"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <Wrench className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">
                Practical Software &amp; Hardware Troubleshooting
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Beyond coursework, I diagnose and resolve everyday OS, software, and hardware bottlenecks for local users—focusing on fast, reliable, root-cause fixes.
              </p>
            </div>
          </div>
          <span className="font-mono-tech shrink-0 text-[11px]" style={{ color: 'var(--text-subtle)' }}>
            GIZA · REMOTE &amp; LOCAL
          </span>
        </div>
      </section>

      {/* 04 / Labs & Foundations Strip */}
      <section id="labs" className="scroll-mt-24 py-14 sm:py-16">
        <div className="flex items-end justify-between border-b pb-5" style={{ borderColor: 'var(--border)' }}>
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
              04 / GitHub Labs &amp; Foundations
            </p>
            <h2 className="mt-1.5 text-xl font-bold tracking-tight sm:text-2xl">
              Smaller repos &amp; engineering exercises
            </h2>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech inline-flex items-center gap-1 text-xs transition-opacity hover:opacity-80"
            style={{ color: 'var(--accent)' }}
          >
            @{PROFILE.githubHandle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div
          className="mt-6 divide-y rounded-2xl border"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          {LAB_EXPERIMENTS.map((lab) => (
            <a
              key={lab.id}
              href={lab.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between gap-2 px-4 py-3.5 transition-colors sm:flex-row sm:items-center sm:px-5"
              style={{ borderColor: 'var(--border)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-subtle)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-semibold tracking-tight">{lab.name}</span>
                  <span
                    className="font-mono-tech rounded-md px-2 py-0.5 text-[10px]"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                  >
                    {lab.language}
                  </span>
                </div>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {lab.summary}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2 text-xs" style={{ color: 'var(--text-subtle)' }}>
                <span className="font-mono-tech">{lab.year}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
