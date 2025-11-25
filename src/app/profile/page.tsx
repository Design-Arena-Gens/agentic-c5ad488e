"use client";
import { useWorkoutStore } from '../../lib/store';

export default function ProfilePage() {
  const logs = useWorkoutStore((s) => s.logs);
  const totalSets = logs.reduce((a,l)=>a+l.sets,0);
  const totalReps = logs.reduce((a,l)=>a+l.reps,0);

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Profile</h1>
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Workouts" value={String(logs.length)} />
        <Stat label="Sets" value={String(totalSets)} />
        <Stat label="Reps" value={String(totalReps)} />
      </div>
      <div className="rounded-xl bg-neutral-900 border border-neutral-800 p-4 text-sm text-neutral-300">
        Install this app to your home screen from your browser menu for a native-like experience.
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4 text-center">
      <div className="text-2xl font-bold tabular-nums">{value}</div>
      <div className="text-xs text-neutral-400">{label}</div>
    </div>
  );
}
