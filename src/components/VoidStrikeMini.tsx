import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { SoundKind } from '../hooks/useSound';

interface VoidStrikeMiniProps {
  playSound: (kind?: SoundKind) => void;
}

interface Bullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

interface Asteroid {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  angle: number;
  spin: number;
  sides: number[];
}

function makeAsteroid(x: number, y: number, r: number, vx?: number, vy?: number): Asteroid {
  const angle = Math.random() * Math.PI * 2;
  const speed = (65 - r * 0.7) * (0.75 + Math.random() * 0.6);
  const sides = Array.from({ length: 8 }, () => 0.78 + Math.random() * 0.34);
  return {
    x,
    y,
    vx: vx ?? Math.cos(angle) * speed,
    vy: vy ?? Math.sin(angle) * speed,
    r,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 1.8,
    sides,
  };
}

export function VoidStrikeMini({ playSound }: VoidStrikeMiniProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [runId, setRunId] = useState(0);

  // Refs for controls (keyboard + mobile touch buttons)
  const keysRef = useRef({
    left: false,
    right: false,
    up: false,
    fire: false,
  });

  const restart = useCallback(() => {
    playSound('switch');
    setScore(0);
    setGameOver(false);
    setRunId((n) => n + 1);
  }, [playSound]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 560;
    const H = 320;
    let raf = 0;
    let lastTime = performance.now();
    let localScore = 0;
    let isDead = false;
    let spawnTimer = 0;

    const ship = {
      x: W / 2,
      y: H / 2,
      vx: 0,
      vy: 0,
      angle: -Math.PI / 2,
      cooldown: 0,
    };

    const bullets: Bullet[] = [];
    const asteroids: Asteroid[] = [
      makeAsteroid(70, 60, 26),
      makeAsteroid(W - 80, 75, 28),
      makeAsteroid(95, H - 65, 24),
      makeAsteroid(W - 90, H - 70, 26),
    ];

    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') keysRef.current.left = true;
      if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') keysRef.current.right = true;
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') keysRef.current.up = true;
      if (e.key === ' ') keysRef.current.fire = true;
      if ((e.key === 'r' || e.key === 'R') && isDead) restart();
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') keysRef.current.left = false;
      if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') keysRef.current.right = false;
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') keysRef.current.up = false;
      if (e.key === ' ') keysRef.current.fire = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const wrap = (obj: { x: number; y: number }, pad = 0) => {
      if (obj.x < -pad) obj.x = W + pad;
      if (obj.x > W + pad) obj.x = -pad;
      if (obj.y < -pad) obj.y = H + pad;
      if (obj.y > H + pad) obj.y = -pad;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDead) {
        const k = keysRef.current;
        if (k.left) ship.angle -= 3.8 * dt;
        if (k.right) ship.angle += 3.8 * dt;
        if (k.up) {
          ship.vx += Math.cos(ship.angle) * 230 * dt;
          ship.vy += Math.sin(ship.angle) * 230 * dt;
        }
        ship.vx *= 0.992;
        ship.vy *= 0.992;
        ship.x += ship.vx * dt;
        ship.y += ship.vy * dt;
        wrap(ship, 12);

        ship.cooldown = Math.max(0, ship.cooldown - dt);
        if (k.fire && ship.cooldown === 0) {
          ship.cooldown = 0.22;
          bullets.push({
            x: ship.x + Math.cos(ship.angle) * 14,
            y: ship.y + Math.sin(ship.angle) * 14,
            vx: Math.cos(ship.angle) * 380 + ship.vx * 0.25,
            vy: Math.sin(ship.angle) * 380 + ship.vy * 0.25,
            life: 1.15,
          });
          playSound('tick');
        }

        // Periodic asteroid spawn from viewport edge
        spawnTimer += dt;
        if (spawnTimer > 2.4 && asteroids.length < 11) {
          spawnTimer = 0;
          const edge = Math.floor(Math.random() * 4);
          const sx = edge === 0 ? -24 : edge === 1 ? W + 24 : Math.random() * W;
          const sy = edge === 2 ? -24 : edge === 3 ? H + 24 : Math.random() * H;
          asteroids.push(makeAsteroid(sx, sy, 22 + Math.random() * 8));
        }

        // Update bullets
        for (let i = bullets.length - 1; i >= 0; i--) {
          const b = bullets[i];
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.life -= dt;
          wrap(b, 4);
          if (b.life <= 0) bullets.splice(i, 1);
        }

        // Update asteroids & check collisions
        for (let i = asteroids.length - 1; i >= 0; i--) {
          const a = asteroids[i];
          a.x += a.vx * dt;
          a.y += a.vy * dt;
          a.angle += a.spin * dt;
          wrap(a, a.r);

          // Bullet hits
          let destroyed = false;
          for (let j = bullets.length - 1; j >= 0; j--) {
            const b = bullets[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < a.r + 3) {
              bullets.splice(j, 1);
              asteroids.splice(i, 1);
              destroyed = true;
              localScore += a.r > 18 ? 10 : 25;
              setScore(localScore);
              setBest((prev) => Math.max(prev, localScore));
              playSound('blip');
              if (a.r > 15) {
                const nr = a.r * 0.62;
                asteroids.push(makeAsteroid(a.x, a.y, nr, a.vx * 1.25 + 24, a.vy * 1.25 - 24));
                asteroids.push(makeAsteroid(a.x, a.y, nr, -a.vx * 1.2 - 20, a.vy * 1.2 + 22));
              }
              break;
            }
          }
          if (destroyed) continue;

          // Ship collision
          if (Math.hypot(a.x - ship.x, a.y - ship.y) < a.r + 9) {
            isDead = true;
            setGameOver(true);
            playSound('blip');
          }
        }
      }

      // Render frame
      ctx.fillStyle = '#0a0b10';
      ctx.fillRect(0, 0, W, H);

      // Subtle CAD grid inside arcade
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1;
      for (let gx = 40; gx < W; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = 40; gy < H; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      // Draw asteroids
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.6;
      for (const a of asteroids) {
        ctx.beginPath();
        for (let s = 0; s < a.sides.length; s++) {
          const ang = a.angle + (s / a.sides.length) * Math.PI * 2;
          const rad = a.r * a.sides[s];
          const px = a.x + Math.cos(ang) * rad;
          const py = a.y + Math.sin(ang) * rad;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }

      // Draw bullets
      ctx.fillStyle = '#f59e0b';
      for (const b of bullets) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw ship
      if (!isDead) {
        ctx.save();
        ctx.translate(ship.x, ship.y);
        ctx.rotate(ship.angle);
        ctx.strokeStyle = '#7f8eff';
        ctx.fillStyle = 'rgba(127, 142, 255, 0.2)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(14, 0);
        ctx.lineTo(-10, -8);
        ctx.lineTo(-6, 0);
        ctx.lineTo(-10, 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        if (keysRef.current.up) {
          ctx.strokeStyle = '#f59e0b';
          ctx.beginPath();
          ctx.moveTo(-7, -3);
          ctx.lineTo(-15, 0);
          ctx.lineTo(-7, 3);
          ctx.stroke();
        }
        ctx.restore();
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [runId, playSound, restart]);

  const bindTouch = (key: keyof typeof keysRef.current) => ({
    onPointerDown: () => {
      keysRef.current[key] = true;
    },
    onPointerUp: () => {
      keysRef.current[key] = false;
    },
    onPointerLeave: () => {
      keysRef.current[key] = false;
    },
  });

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="font-mono-tech flex items-center gap-3">
          <span>
            SCORE: <strong style={{ color: 'var(--accent)' }}>{score}</strong>
          </span>
          <span style={{ color: 'var(--text-muted)' }}>BEST: {best}</span>
        </div>
        <button
          type="button"
          onClick={restart}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
          }}
        >
          <RotateCcw className="h-3 w-3" />
          Restart
        </button>
      </div>

      <div className="relative overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border-strong)' }}>
        <canvas
          ref={canvasRef}
          width={560}
          height={320}
          className="block aspect-[7/4] w-full bg-[#0a0b10]"
        />
        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 text-white backdrop-blur-[2px]">
            <p className="font-mono-tech text-xs tracking-widest text-amber-400">HULL BREACHED</p>
            <p className="mt-1 text-2xl font-bold">Score: {score}</p>
            <button
              type="button"
              onClick={restart}
              className="mt-4 cursor-pointer rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black transition-opacity hover:opacity-90"
            >
              Play Again (R)
            </button>
          </div>
        )}
      </div>

      {/* Controls legend + touch-friendly buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
          WASD / Arrows to steer &amp; thrust · SPACE to fire · Browser tribute to Python/Pygame VoidStrike
        </p>
        <div className="flex items-center gap-1.5 sm:hidden">
          {(['left', 'up', 'right', 'fire'] as const).map((k) => (
            <button
              key={k}
              type="button"
              {...bindTouch(k)}
              className="font-mono-tech rounded-lg px-3 py-1.5 text-xs font-medium select-none"
              style={{
                backgroundColor: k === 'fire' ? 'var(--accent)' : 'var(--bg-subtle)',
                color: k === 'fire' ? 'var(--accent-contrast)' : 'var(--text)',
                border: '1px solid var(--border)',
              }}
            >
              {k === 'left' ? '◀' : k === 'right' ? '▶' : k === 'up' ? '▲' : 'FIRE'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
