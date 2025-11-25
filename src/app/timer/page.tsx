"use client";
import { useEffect, useMemo, useRef, useState } from 'react';
import { clsx } from 'clsx';

export default function TimerPage() {
  const [work, setWork] = useState(30);
  const [rest, setRest] = useState(15);
  const [rounds, setRounds] = useState(8);
  const [current, setCurrent] = useState<'work'|'rest'>('work');
  const [remaining, setRemaining] = useState(work);
  const [round, setRound] = useState(1);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => { setRemaining(current==='work' ? work : rest); }, [work, rest, current]);

  const beep = useMemo(() => {
    if (typeof window === 'undefined') return null;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      return () => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(880, ctx.currentTime);
        g.gain.setValueAtTime(0.0001, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
        o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.3);
      };
    } catch { return null; }
  }, []);

  useEffect(() => {
    if (!running) { if (intervalRef.current) window.clearInterval(intervalRef.current); return; }
    intervalRef.current = window.setInterval(() => {
      setRemaining((t) => {
        if (t <= 1) {
          beep && beep();
          if (current === 'work') {
            setCurrent('rest');
            return rest;
          } else {
            if (round >= rounds) { setRunning(false); return 0; }
            setRound((r) => r + 1);
            setCurrent('work');
            return work;
          }
        }
        return t - 1;
      });
    }, 1000) as unknown as number;
    return () => { if (intervalRef.current) window.clearInterval(intervalRef.current); };
  }, [running, current, rest, work, round, rounds, beep]);

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Intervals</h1>
      <div className={clsx("rounded-2xl p-6 text-center border", current==='work' ? 'bg-brand-600/20 border-brand-600/40' : 'bg-emerald-600/20 border-emerald-600/40')}>
        <div className="text-sm uppercase tracking-widest text-neutral-300">{current}</div>
        <div className="text-6xl font-black tabular-nums mt-1">{remaining}s</div>
        <div className="text-xs text-neutral-400 mt-1">Round {round}/{rounds}</div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <NumberInput label="Work" value={work} setValue={setWork} />
        <NumberInput label="Rest" value={rest} setValue={setRest} />
        <NumberInput label="Rounds" value={rounds} setValue={setRounds} />
      </div>

      <div className="flex gap-3">
        <button onClick={() => setRunning((v) => !v)} className="flex-1 rounded-xl bg-brand-600 px-4 py-3 font-semibold">{running ? 'Pause' : 'Start'}</button>
        <button onClick={() => { setRound(1); setCurrent('work'); setRemaining(work); setRunning(false); }} className="rounded-xl bg-neutral-800 px-4 py-3">Reset</button>
      </div>
    </div>
  );
}

function NumberInput({ label, value, setValue }: { label: string; value: number; setValue: (n:number)=>void }) {
  return (
    <label className="block rounded-xl border border-neutral-800 bg-neutral-900 p-3">
      <div className="text-xs text-neutral-400 mb-1">{label}</div>
      <input type="number" className="w-full bg-transparent outline-none text-lg" value={value}
        onChange={(e)=> setValue(Math.max(1, Number(e.target.value||0)))} />
    </label>
  );
}
