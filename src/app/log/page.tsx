"use client";
import { useWorkoutStore } from '../../lib/store';
import { useState } from 'react';

export default function LogPage() {
  const addLog = useWorkoutStore((s) => s.addLog);
  const logs = useWorkoutStore((s) => s.logs);
  const [exercise, setExercise] = useState('Push Ups');
  const [reps, setReps] = useState(10);
  const [sets, setSets] = useState(3);

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Log Workout</h1>

      <div className="space-y-3">
        <label className="block rounded-xl border border-neutral-800 bg-neutral-900 p-3">
          <div className="text-xs text-neutral-400 mb-1">Exercise</div>
          <input value={exercise} onChange={(e)=>setExercise(e.target.value)} className="w-full bg-transparent outline-none" />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block rounded-xl border border-neutral-800 bg-neutral-900 p-3">
            <div className="text-xs text-neutral-400 mb-1">Sets</div>
            <input type="number" value={sets} onChange={(e)=>setSets(Number(e.target.value||0))} className="w-full bg-transparent outline-none" />
          </label>
          <label className="block rounded-xl border border-neutral-800 bg-neutral-900 p-3">
            <div className="text-xs text-neutral-400 mb-1">Reps</div>
            <input type="number" value={reps} onChange={(e)=>setReps(Number(e.target.value||0))} className="w-full bg-transparent outline-none" />
          </label>
        </div>
        <button onClick={()=> addLog({ exercise, reps, sets, date: new Date().toISOString() })} className="w-full rounded-xl bg-brand-600 px-4 py-3 font-semibold">Add Entry</button>
      </div>

      <section>
        <h2 className="text-lg font-semibold mb-2">History</h2>
        <ul className="space-y-2">
          {logs.length === 0 && (<li className="text-neutral-400 text-sm">No entries yet.</li>)}
          {logs.map((l, idx) => (
            <li key={idx} className="rounded-xl border border-neutral-800 bg-neutral-900 p-3 flex items-center justify-between">
              <div>
                <div className="font-medium">{l.exercise}</div>
                <div className="text-xs text-neutral-400">{l.sets} x {l.reps} ? {new Date(l.date).toLocaleDateString()}</div>
              </div>
              <button onClick={()=> useWorkoutStore.getState().removeLog(idx)} className="text-sm text-red-400">Delete</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
