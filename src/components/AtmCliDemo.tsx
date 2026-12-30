import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { SoundKind } from '../hooks/useSound';

interface AtmCliDemoProps {
  playSound: (kind?: SoundKind) => void;
}

interface Line {
  id: number;
  kind: 'sys' | 'input' | 'ok' | 'err' | 'meta';
  text: string;
}

const DEMO_PIN = '1234';

export function AtmCliDemo({ playSound }: AtmCliDemoProps) {
  const [authed, setAuthed] = useState(false);
  const [locked, setLocked] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [balance, setBalance] = useState(4250);
  const [history, setHistory] = useState<string[]>([
    'OPENING BALANCE   +4,250.00 EGP',
  ]);
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<Line[]>([
    { id: 1, kind: 'sys', text: 'ATM SYSTEM CLI v1.0 — Modular Auth · Tx Guard · Ledger' },
    { id: 2, kind: 'meta', text: '[AUTH] Session locked. Enter PIN to authenticate (demo PIN: 1234).' },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(3);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const pushLines = (entries: Omit<Line, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ ...e, id: nextId.current++ })),
    ]);
  };

  const resetSession = () => {
    playSound('switch');
    setAuthed(false);
    setLocked(false);
    setAttempts(0);
    setBalance(4250);
    setHistory(['OPENING BALANCE   +4,250.00 EGP']);
    setLines([
      { id: nextId.current++, kind: 'sys', text: 'ATM SYSTEM CLI v1.0 — Session reset cleanly.' },
      { id: nextId.current++, kind: 'meta', text: '[AUTH] Enter demo PIN 1234 to authenticate.' },
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    playSound('tick');

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    if (locked) {
      pushLines([
        { kind: 'input', text: `> ${trimmed}` },
        { kind: 'err', text: '[AUTH] Account locked after 3 invalid PINs. Click Reset to restart demo.' },
      ]);
      return;
    }

    if (!authed) {
      const candidate = cmd === 'pin' ? parts[1] ?? '' : trimmed;
      if (candidate === DEMO_PIN) {
        setAuthed(true);
        setAttempts(0);
        pushLines([
          { kind: 'input', text: '> ****' },
          { kind: 'ok', text: '[AUTH] PIN verified. Access granted to account #MM-2026.' },
          { kind: 'meta', text: 'Commands: balance | deposit <amt> | withdraw <amt> | history | lock | help' },
        ]);
      } else {
        const nextAttempts = attempts + 1;
        setAttempts(nextAttempts);
        if (nextAttempts >= 3) {
          setLocked(true);
          pushLines([
            { kind: 'input', text: `> ${trimmed}` },
            { kind: 'err', text: '[AUTH] Invalid PIN (3/3). Access denied — terminal locked for security.' },
          ]);
        } else {
          pushLines([
            { kind: 'input', text: `> ${trimmed}` },
            { kind: 'err', text: `[AUTH] Invalid PIN (${nextAttempts}/3). Try demo PIN: 1234` },
          ]);
        }
      }
      return;
    }

    if (cmd === 'help') {
      pushLines([
        { kind: 'input', text: `> ${trimmed}` },
        {
          kind: 'sys',
          text: 'Available commands: balance | deposit <amount> | withdraw <amount> | history | lock | clear',
        },
      ]);
      return;
    }

    if (cmd === 'balance') {
      pushLines([
        { kind: 'input', text: `> ${trimmed}` },
        { kind: 'ok', text: `[LEDGER] Current Balance: ${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })} EGP` },
      ]);
      return;
    }

    if (cmd === 'deposit') {
      const amt = Number(parts[1]);
      if (!Number.isFinite(amt) || amt <= 0) {
        pushLines([
          { kind: 'input', text: `> ${trimmed}` },
          { kind: 'err', text: '[TX_GUARD] Validation error: deposit amount must be a positive number.' },
        ]);
        return;
      }
      if (amt > 50000) {
        pushLines([
          { kind: 'input', text: `> ${trimmed}` },
          { kind: 'err', text: '[TX_GUARD] Limit exceeded: max single deposit is 50,000 EGP.' },
        ]);
        return;
      }
      const next = balance + amt;
      setBalance(next);
      setHistory((h) => [...h, `DEPOSIT           +${amt.toLocaleString('en-US', { minimumFractionDigits: 2 })} EGP`]);
      pushLines([
        { kind: 'input', text: `> ${trimmed}` },
        {
          kind: 'ok',
          text: `[TX_ENGINE] Deposited ${amt.toFixed(2)} EGP → New balance: ${next.toLocaleString('en-US', { minimumFractionDigits: 2 })} EGP`,
        },
      ]);
      return;
    }

    if (cmd === 'withdraw') {
      const amt = Number(parts[1]);
      if (!Number.isFinite(amt) || amt <= 0) {
        pushLines([
          { kind: 'input', text: `> ${trimmed}` },
          { kind: 'err', text: '[TX_GUARD] Validation error: withdrawal amount must be a positive number.' },
        ]);
        return;
      }
      if (amt > balance) {
        pushLines([
          { kind: 'input', text: `> ${trimmed}` },
          {
            kind: 'err',
            text: `[TX_GUARD] Insufficient funds. Available: ${balance.toFixed(2)} EGP (requested ${amt.toFixed(2)} EGP).`,
          },
        ]);
        return;
      }
      const next = balance - amt;
      setBalance(next);
      setHistory((h) => [...h, `WITHDRAWAL        -${amt.toLocaleString('en-US', { minimumFractionDigits: 2 })} EGP`]);
      pushLines([
        { kind: 'input', text: `> ${trimmed}` },
        {
          kind: 'ok',
          text: `[TX_ENGINE] Dispensed ${amt.toFixed(2)} EGP → Remaining balance: ${next.toLocaleString('en-US', { minimumFractionDigits: 2 })} EGP`,
        },
      ]);
      return;
    }

    if (cmd === 'history') {
      pushLines([
        { kind: 'input', text: `> ${trimmed}` },
        ...history.map((entry) => ({ kind: 'meta' as const, text: `  ${entry}` })),
      ]);
      return;
    }

    if (cmd === 'lock' || cmd === 'exit') {
      setAuthed(false);
      pushLines([
        { kind: 'input', text: `> ${trimmed}` },
        { kind: 'meta', text: '[AUTH] Session closed. Enter PIN 1234 to authenticate again.' },
      ]);
      return;
    }

    pushLines([
      { kind: 'input', text: `> ${trimmed}` },
      { kind: 'err', text: `[CONTROL] Unknown command "${cmd}". Type "help" for available commands.` },
    ]);
  };

  const quickChips = !authed
    ? ['1234', '9999']
    : ['balance', 'deposit 500', 'withdraw 250', 'withdraw 99999', 'history', 'lock'];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <div className="font-mono-tech flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: locked ? '#ef4444' : authed ? 'var(--emerald)' : 'var(--amber)' }}
          />
          <span>
            STATE: {locked ? 'LOCKED' : authed ? 'AUTHENTICATED' : 'AWAITING PIN (1234)'}
          </span>
        </div>
        <button
          type="button"
          onClick={resetSession}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
          }}
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* Terminal output */}
      <div
        ref={scrollRef}
        className="font-mono-tech h-64 overflow-y-auto rounded-xl border bg-[#0a0b10] p-4 text-xs leading-relaxed text-zinc-200"
        style={{ borderColor: 'var(--border-strong)' }}
      >
        {lines.map((line) => (
          <div
            key={line.id}
            className={
              line.kind === 'ok'
                ? 'text-emerald-400'
                : line.kind === 'err'
                  ? 'text-rose-400'
                  : line.kind === 'input'
                    ? 'mt-1.5 text-indigo-300'
                    : line.kind === 'meta'
                      ? 'text-zinc-400'
                      : 'text-zinc-100'
            }
          >
            {line.text}
          </div>
        ))}
      </div>

      {/* Command input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput('');
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={authed ? 'Type a command (e.g. withdraw 250)...' : 'Enter demo PIN 1234...'}
          className="font-mono-tech flex-1 rounded-xl border px-3.5 py-2 text-xs outline-none"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text)',
          }}
        />
        <button
          type="submit"
          className="cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold"
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-contrast)',
          }}
        >
          Run
        </button>
      </form>

      {/* One-click command chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-mono-tech text-[10px]" style={{ color: 'var(--text-subtle)' }}>
          Quick try:
        </span>
        {quickChips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => runCommand(chip)}
            className="font-mono-tech cursor-pointer rounded-md px-2 py-0.5 text-[11px] transition-colors"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
            }}
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
