"use client";
import { useWorkoutStore } from '../lib/store';

export function WorkoutList() {
  const plan = useWorkoutStore((s) => s.plan);
  const toggleComplete = useWorkoutStore((s) => s.toggleComplete);
  return (
    <ul className="space-y-2">
      {plan.map((item, idx) => (
        <li key={idx} className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900 p-3">
          <div>
            <div className="font-medium">{item.name}</div>
            <div className="text-xs text-neutral-400">{item.sets} x {item.reps}</div>
          </div>
          <button onClick={()=> toggleComplete(idx)} className={"text-sm rounded-lg px-3 py-1 border " + (item.completed ? 'border-emerald-600 text-emerald-400' : 'border-neutral-700 text-neutral-300') }>
            {item.completed ? 'Done' : 'Mark'}
          </button>
        </li>
      ))}
    </ul>
  );
}
