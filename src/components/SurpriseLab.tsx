import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gamepad2, Shuffle, Sparkles, Terminal, X } from 'lucide-react';
import type { SoundKind } from '../hooks/useSound';
import { VoidStrikeMini } from './VoidStrikeMini';
import { AtmCliDemo } from './AtmCliDemo';

export type ActiveDemo = 'voidstrike' | 'atm' | null;

interface SurpriseLabProps {
  activeDemo: ActiveDemo;
  quietMode: boolean;
  onSetDemo: (demo: ActiveDemo) => void;
  onSurpriseProject: () => void;
  playSound: (kind?: SoundKind) => void;
}

export function SurpriseLab({
  activeDemo,
  quietMode,
  onSetDemo,
  onSurpriseProject,
  playSound,
}: SurpriseLabProps) {
  useEffect(() => {
    if (!activeDemo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSetDemo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeDemo, onSetDemo]);

  return (
    <>
      {/* Floating Bottom-Center "Surprise Me" Pill (inspired by directoryyy.com) */}
      {!quietMode && (
        <div className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4">
          <div className="surface-glass pointer-events-auto flex items-center gap-1 rounded-full p-1.5 shadow-xl">
            <button
              type="button"
              onClick={() => {
                playSound('open');
                onSetDemo('voidstrike');
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Lab
            </button>
            <button
              type="button"
              onClick={() => {
                playSound('switch');
                onSurpriseProject();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
              style={{ color: 'var(--text)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-subtle)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <Shuffle className="h-3.5 w-3.5" />
              Surprise me
            </button>
          </div>
        </div>
      )}

      {/* Interactive Lab Modal */}
      <AnimatePresence>
        {activeDemo && (
          <div
            className="no-print fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Interactive Project Lab"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => onSetDemo(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-2xl rounded-2xl border p-5 shadow-2xl sm:p-6"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className="flex items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSound('switch');
                      onSetDemo('voidstrike');
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: activeDemo === 'voidstrike' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      color: activeDemo === 'voidstrike' ? 'var(--accent)' : 'var(--text-muted)',
                      border: `1px solid ${activeDemo === 'voidstrike' ? 'var(--accent)' : 'var(--border)'}`,
                    }}
                  >
                    <Gamepad2 className="h-3.5 w-3.5" />
                    VoidStrike Arcade
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound('switch');
                      onSetDemo('atm');
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: activeDemo === 'atm' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      color: activeDemo === 'atm' ? 'var(--accent)' : 'var(--text-muted)',
                      border: `1px solid ${activeDemo === 'atm' ? 'var(--accent)' : 'var(--border)'}`,
                    }}
                  >
                    <Terminal className="h-3.5 w-3.5" />
                    ATM CLI Simulator
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playSound('tick');
                    onSetDemo(null);
                  }}
                  aria-label="Close Interactive Lab"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4">
                {activeDemo === 'voidstrike' ? (
                  <VoidStrikeMini playSound={playSound} />
                ) : (
                  <AtmCliDemo playSound={playSound} />
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
