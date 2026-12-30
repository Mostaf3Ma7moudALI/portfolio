import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, MapPin, RotateCw } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useCairoTime } from '../hooks/useCairoTime';
import type { SoundKind } from '../hooks/useSound';

interface HeroLanyardProps {
  quietMode: boolean;
  onOpenCv: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  playSound: (kind?: SoundKind) => void;
}

export function HeroLanyard({
  quietMode,
  onOpenCv,
  onCopyEmail,
  emailCopied,
  playSound,
}: HeroLanyardProps) {
  const [flipped, setFlipped] = useState(false);
  const { timeString, offsetLabel, tzShort } = useCairoTime();

  // Tactile spring pendulum physics for Loud mode
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 220, damping: 16, mass: 0.9 });
  const springY = useSpring(rawY, { stiffness: 220, damping: 16, mass: 0.9 });
  const swingRotate = useTransform(springX, [-160, 0, 160], [16, 0, -16]);
  const strapSkew = useTransform(springX, [-160, 0, 160], [-14, 0, 14]);
  const strapScaleY = useTransform(springY, [-30, 0, 90], [0.92, 1, 1.18]);

  if (quietMode) {
    return (
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-wider" style={{ color: 'var(--text-subtle)' }}>
              Quick Profile · {PROFILE.passId}
            </p>
            <h2 className="mt-1 text-lg font-semibold">{PROFILE.name}</h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {PROFILE.faculty}, {PROFILE.university} ({PROFILE.educationPeriod})
            </p>
          </div>
          <span
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium"
            style={{ backgroundColor: 'var(--emerald-soft)', color: 'var(--emerald)' }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--emerald)' }} />
            {PROFILE.availability}
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
          <div>
            <dt className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-subtle)' }}>
              Location
            </dt>
            <dd className="mt-0.5 font-medium">{PROFILE.location}</dd>
          </div>
          <div>
            <dt className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-subtle)' }}>
              Local Time
            </dt>
            <dd className="font-mono-tech mt-0.5">
              {timeString} {tzShort} · {offsetLabel}
            </dd>
          </div>
          <div>
            <dt className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-subtle)' }}>
              Core Stack
            </dt>
            <dd className="mt-0.5">Java · C++ · Python · React</dd>
          </div>
          <div>
            <dt className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-subtle)' }}>
              Languages
            </dt>
            <dd className="mt-0.5">Arabic (Native) · English</dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              playSound('open');
              onOpenCv();
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium"
            style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
          >
            <FileText className="h-3.5 w-3.5" />
            Printable CV
          </button>
          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          >
            {emailCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {emailCopied ? 'Copied Email' : PROFILE.email}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-start pt-2 select-none">
      {/* Subtle blueprint dimension ticks behind the hanging pass */}
      <div
        aria-hidden="true"
        className="font-mono-tech pointer-events-none absolute -top-2 right-2 hidden text-[10px] sm:block"
        style={{ color: 'var(--text-subtle)' }}
      >
        PASS_OBJ // DRAG OR FLIP
      </div>

      {/* Lanyard Top Anchor Mount */}
      <div
        className="z-10 flex h-4 w-16 items-center justify-center rounded-full"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border-strong)',
        }}
      >
        <div
          className="h-1.5 w-7 rounded-full"
          style={{ backgroundColor: 'var(--border-strong)' }}
        />
      </div>

      {/* Woven Lanyard Strap */}
      <motion.div
        style={{ skewX: strapSkew, scaleY: strapScaleY, transformOrigin: 'top center' }}
        className="relative -mt-1 flex h-16 w-9 flex-col items-center justify-between overflow-hidden py-2"
      >
        <div
          className="absolute inset-0 rounded-b-sm"
          style={{
            backgroundColor: 'var(--lanyard-strap)',
            borderLeft: '1px solid rgba(255,255,255,0.08)',
            borderRight: '1px solid rgba(255,255,255,0.08)',
          }}
        />
        <span className="font-mono-tech relative z-10 text-[7px] tracking-[0.22em] text-white/45">
          CAIRO
        </span>
        <span className="font-mono-tech relative z-10 text-[7px] tracking-[0.22em] text-white/45">
          CS·23
        </span>
      </motion.div>

      {/* Metal Swivel Clasp */}
      <div
        className="relative z-20 -mt-1 flex h-5 w-8 items-center justify-center rounded-md"
        style={{
          background: 'linear-gradient(180deg, #9ca3af 0%, #4b5563 100%)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.35)',
        }}
      >
        <div className="h-2 w-4 rounded-sm bg-black/45" />
      </div>

      {/* Draggable + Flippable Tactile ID Badge */}
      <motion.div
        drag
        dragConstraints={{ left: -120, right: 120, top: -30, bottom: 90 }}
        dragSnapToOrigin
        dragElastic={0.32}
        style={{
          x: rawX,
          y: rawY,
          rotate: swingRotate,
          perspective: 1100,
        }}
        whileHover={{ scale: 1.015 }}
        whileTap={{ cursor: 'grabbing', scale: 0.99 }}
        onDragStart={() => playSound('tick')}
        className="relative -mt-1.5 w-full max-w-[310px] cursor-grab"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 210, damping: 22 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-[390px] w-full"
        >
          {/* FRONT FACE */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              background: 'var(--lanyard-bg)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-lanyard)',
            }}
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] p-5"
          >
            {/* Slot Hole + Top Status */}
            <div>
              <div className="mx-auto mb-4 h-2.5 w-14 rounded-full" style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border-strong)' }} />

              <div className="flex items-center justify-between">
                <span
                  className="font-mono-tech text-[10px] font-medium tracking-widest uppercase"
                  style={{ color: 'var(--text-subtle)' }}
                >
                  {PROFILE.passId}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium"
                  style={{ backgroundColor: 'var(--emerald-soft)', color: 'var(--emerald)' }}
                >
                  <span
                    className="h-1.5 w-1.5 animate-pulse rounded-full"
                    style={{ backgroundColor: 'var(--emerald)' }}
                  />
                  Available
                </span>
              </div>

              {/* Stylized Monogram Emblem */}
              <div className="mt-5 flex items-center gap-3.5">
                <div
                  className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    border: '1px solid var(--accent)',
                    color: 'var(--accent)',
                  }}
                >
                  <span className="font-mono-tech text-lg font-bold tracking-tighter">MM</span>
                  <div
                    className="pointer-events-none absolute -right-2 -bottom-2 h-6 w-6 rounded-full blur-md"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                </div>
                <div>
                  <h2 className="text-lg leading-tight font-bold tracking-tight">
                    {PROFILE.name}
                  </h2>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    {PROFILE.shortRole}
                  </p>
                  <p
                    className="font-mono-tech mt-1 flex items-center gap-1 text-[10px]"
                    style={{ color: 'var(--text-subtle)' }}
                  >
                    <MapPin className="h-3 w-3" />
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Middle Spec Grid */}
            <div
              className="rounded-xl p-3"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-mono-tech uppercase" style={{ color: 'var(--text-subtle)' }}>
                  Faculty of Science
                </span>
                <span className="font-mono-tech" style={{ color: 'var(--text-muted)' }}>
                  Cairo Univ.
                </span>
              </div>
              <div
                className="my-2.5 h-px w-full"
                style={{ backgroundColor: 'var(--border)' }}
              />
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-subtle)' }}>
                    Local Clock
                  </div>
                  <div className="font-mono-tech mt-0.5 text-sm font-semibold tabular-nums">
                    {timeString}{' '}
                    <span className="text-[10px] font-normal" style={{ color: 'var(--text-muted)' }}>
                      {tzShort}
                    </span>
                  </div>
                </div>
                <span
                  className="font-mono-tech rounded-md px-2 py-0.5 text-[10px]"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {offsetLabel}
                </span>
              </div>
            </div>

            {/* Bottom Strip + Flip Trigger */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="flex gap-1.5">
                {['Java', 'Python', 'React'].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech rounded-md px-2 py-0.5 text-[10px]"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  playSound('switch');
                  setFlipped(true);
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                <RotateCw className="h-3 w-3" />
                Flip
              </button>
            </div>
          </div>

          {/* BACK FACE */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background: 'var(--lanyard-bg)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-lanyard)',
            }}
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] p-5"
          >
            <div>
              <div className="mx-auto mb-4 h-2.5 w-14 rounded-full" style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border-strong)' }} />
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-subtle)' }}>
                  SPEC SHEET // BACK
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    playSound('switch');
                    setFlipped(false);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text)',
                  }}
                >
                  <RotateCw className="h-3 w-3" />
                  Front
                </button>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <span style={{ color: 'var(--text-subtle)' }}>Focus</span>
                  <span className="font-medium">SWE Internships</span>
                </div>
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <span style={{ color: 'var(--text-subtle)' }}>Core</span>
                  <span className="font-mono-tech text-[11px]">Java · C++ · Py · JS</span>
                </div>
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <span style={{ color: 'var(--text-subtle)' }}>Creative</span>
                  <span>Photoshop · Premiere</span>
                </div>
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <span style={{ color: 'var(--text-subtle)' }}>Languages</span>
                  <span>Arabic · English</span>
                </div>
              </div>
            </div>

            {/* Direct Quick Actions */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  playSound('open');
                  onOpenCv();
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
              >
                <span className="flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5" />
                  Open Printable CV
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onCopyEmail();
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                }}
              >
                <span className="flex items-center gap-2 truncate">
                  {emailCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {emailCopied ? 'Copied!' : PROFILE.email}
                </span>
              </button>

              {/* Stylized vector barcode */}
              <div className="flex items-end justify-between pt-2 opacity-60" aria-hidden="true">
                <div className="flex h-6 items-end gap-[2px]">
                  {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 2, 1, 3, 1, 2].map((w, idx) => (
                    <span
                      key={idx}
                      style={{
                        width: `${w * 2}px`,
                        height: idx % 3 === 0 ? '24px' : '18px',
                        backgroundColor: 'var(--text)',
                      }}
                    />
                  ))}
                </div>
                <span className="font-mono-tech text-[9px] tracking-widest">
                  MM·2026·EG
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <p
        className="font-mono-tech mt-3 text-[10px]"
        style={{ color: 'var(--text-subtle)' }}
      >
        Drag pass for spring physics · Click Flip for specs
      </p>
    </div>
  );
}
