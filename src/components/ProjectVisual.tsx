import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  visualType: ProjectItem['visualType'];
  quietMode: boolean;
}

export function ProjectVisual({ visualType, quietMode }: ProjectVisualProps) {
  if (visualType === 'scilibrary') {
    return (
      <div
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl p-4"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        {/* Subtle blueprint corner measurements */}
        <span className="font-mono-tech absolute top-2.5 left-3 text-[9px]" style={{ color: 'var(--text-subtle)' }}>
          WEB + MOBILE // CS303
        </span>
        <span
          className="font-mono-tech absolute top-2.5 right-3 inline-flex items-center gap-1 text-[9px]"
          style={{ color: 'var(--emerald)' }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--emerald)' }} />
          VERCEL LIVE
        </span>

        {/* Stylized Web + Mobile Dual Mockup */}
        <div className="mt-4 flex items-end gap-3">
          {/* Web dashboard frame */}
          <div
            className="w-48 rounded-lg p-2.5 transition-transform duration-300 group-hover:-translate-y-1"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <div className="flex items-center justify-between border-b pb-1.5" style={{ borderColor: 'var(--border)' }}>
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400/70" />
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400/70" />
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
              </div>
              <span className="font-mono-tech text-[8px]" style={{ color: 'var(--accent)' }}>
                GroqAI · Catalog
              </span>
            </div>
            <div className="mt-2 space-y-1.5">
              {['Algorithms & Data Structures', 'Clean Architecture · Due 4d', 'AI Recommended · ★ 4.9'].map((row, idx) => (
                <div
                  key={row}
                  className="flex items-center justify-between rounded px-1.5 py-1 text-[8px]"
                  style={{ backgroundColor: 'var(--bg-subtle)' }}
                >
                  <span className="truncate font-medium">{row}</span>
                  <span
                    className="font-mono-tech ml-1 shrink-0 text-[7px]"
                    style={{ color: idx === 1 ? 'var(--amber)' : 'var(--emerald)' }}
                  >
                    {idx === 1 ? 'LOAN' : 'OK'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile companion frame */}
          <div
            className="w-16 rounded-xl p-1.5 transition-transform duration-300 group-hover:-translate-y-2"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <div className="mx-auto mb-1.5 h-1 w-5 rounded-full" style={{ backgroundColor: 'var(--border-strong)' }} />
            <div className="space-y-1">
              <div className="h-6 rounded" style={{ backgroundColor: 'var(--accent-soft)' }} />
              <div className="h-2.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }} />
              <div className="h-2.5 w-3/4 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'zombie') {
    return (
      <div
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl p-4"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <span className="font-mono-tech absolute top-2.5 left-3 text-[9px]" style={{ color: 'var(--text-subtle)' }}>
          STATE_GRAPH // ZombieGameMenu.java
        </span>
        <span className="font-mono-tech absolute top-2.5 right-3 text-[9px]" style={{ color: 'var(--emerald)' }}>
          JAVA 2D
        </span>

        {/* Interactive State Machine Diagram */}
        <div className="mt-4 flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-2">
            <div
              className="font-mono-tech rounded-md px-2.5 py-1 text-[10px] font-semibold"
              style={{
                backgroundColor: 'var(--emerald-soft)',
                border: '1px solid var(--emerald)',
                color: 'var(--emerald)',
              }}
            >
              START
            </div>
            <span className="font-mono-tech text-[10px]" style={{ color: 'var(--text-subtle)' }}>
              →
            </span>
            <div
              className="font-mono-tech rounded-md px-2.5 py-1 text-[10px] font-semibold"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-strong)',
              }}
            >
              GAMEPLAY
            </div>
            <span className="font-mono-tech text-[10px]" style={{ color: 'var(--text-subtle)' }}>
              ⇄
            </span>
            <div
              className="font-mono-tech rounded-md px-2.5 py-1 text-[10px] font-semibold transition-transform duration-300 group-hover:scale-105"
              style={{
                backgroundColor: 'var(--accent-soft)',
                border: '1px solid var(--accent)',
                color: 'var(--accent)',
              }}
            >
              PAUSE
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="font-mono-tech rounded px-2 py-0.5 text-[9px]"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px dashed var(--border-strong)',
                color: 'var(--text-muted)',
              }}
            >
              OPTIONS / JLAYER SFX
            </div>
            <div
              className="font-mono-tech rounded px-2 py-0.5 text-[9px]"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px dashed var(--border-strong)',
                color: 'var(--text-muted)',
              }}
            >
              HIGH SCORES I/O
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'voidstrike') {
    return (
      <div
        className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl p-4"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <span className="font-mono-tech absolute top-2.5 left-3 text-[9px]" style={{ color: 'var(--text-subtle)' }}>
          1280×720 // 60 FPS
        </span>
        <span className="font-mono-tech absolute top-2.5 right-3 text-[9px]" style={{ color: 'var(--amber)' }}>
          PLAYABLE LAB
        </span>

        {/* Crisp Vector Arcade Schematic SVG */}
        <svg
          viewBox="0 0 280 120"
          className="mt-3 h-28 w-full max-w-[260px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Asteroids */}
          <polygon
            points="42,26 62,20 74,36 66,56 44,58 32,42"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <polygon
            points="214,22 238,28 244,48 228,62 206,52 204,34"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <polygon
            points="224,78 242,84 236,102 216,100 212,86"
            stroke="var(--amber)"
            strokeOpacity="0.7"
            strokeWidth="1.4"
          />
          <circle cx="88" cy="92" r="10" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Laser bolts */}
          <line
            x1="146"
            y1="56"
            x2="188"
            y2="46"
            stroke="var(--amber)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <circle cx="195" cy="44" r="2.5" fill="var(--amber)" />

          {/* Vector Player Ship */}
          <g className={quietMode ? '' : 'transition-transform duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1'}>
            <polygon
              points="138,58 112,48 119,60 112,72"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="1.8"
            />
          </g>
        </svg>
      </div>
    );
  }

  // ATM CLI visual
  return (
    <div
      className="relative flex h-44 w-full flex-col justify-center overflow-hidden rounded-xl p-4"
      style={{
        backgroundColor: 'var(--bg-subtle)',
        border: '1px solid var(--border)',
      }}
    >
      <span className="font-mono-tech absolute top-2.5 left-3 text-[9px]" style={{ color: 'var(--text-subtle)' }}>
        MODULAR CLI // PIN AUTH
      </span>
      <span className="font-mono-tech absolute top-2.5 right-3 text-[9px]" style={{ color: 'var(--accent)' }}>
        TRY TERMINAL
      </span>

      <div
        className="font-mono-tech mt-4 rounded-lg p-3 text-[10px] leading-relaxed"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-strong)',
        }}
      >
        <div style={{ color: 'var(--text-subtle)' }}>$ ./atm-cli --verify</div>
        <div className="mt-1">
          <span style={{ color: 'var(--emerald)' }}>[AUTH OK]</span>{' '}
          <span>PIN **** · Session Active</span>
        </div>
        <div style={{ color: 'var(--text-muted)' }}>
          &gt; withdraw 250 ··· <span style={{ color: 'var(--emerald)' }}>VALIDATED</span>
        </div>
        <div style={{ color: 'var(--text-subtle)' }}>
          modules: [auth] → [tx_guard] → [ledger]
        </div>
      </div>
    </div>
  );
}
