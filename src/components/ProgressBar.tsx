import React from 'react';

export function ProgressBar({ current, total }: { current: number; total: number }) {
  const percentage = total === 0 ? 0 : Math.round((current / total) * 100);
  return (
    <div className="space-y-2 w-full">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
        <span>Progress</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
        <div className="h-full rounded-full bg-teal-400" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
