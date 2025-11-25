import Link from 'next/link';
import { WorkoutList } from '../components/WorkoutList';

export default function HomePage() {
  return (
    <div className="p-4 space-y-6">
      <header className="pt-2">
        <h1 className="text-2xl font-bold">FitTrack</h1>
        <p className="text-sm text-neutral-400">Your mobile fitness companion</p>
      </header>

      <section className="grid grid-cols-2 gap-3">
        <Link href="/timer" className="rounded-xl bg-brand-600/30 border border-brand-600/40 p-4 hover:bg-brand-600/40 transition">
          <div className="text-lg font-semibold">Quick Timer</div>
          <div className="text-xs text-neutral-300">Intervals & rest</div>
        </Link>
        <Link href="/log" className="rounded-xl bg-neutral-900 border border-neutral-800 p-4 hover:bg-neutral-800 transition">
          <div className="text-lg font-semibold">Log Workout</div>
          <div className="text-xs text-neutral-300">Track sets & reps</div>
        </Link>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">Today&apos;s Plan</h2>
        <WorkoutList />
      </section>
    </div>
  );
}
