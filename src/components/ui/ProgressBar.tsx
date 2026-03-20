"use client";

interface ProgressBarProps {
  value: number; // 0–100
  urgent?: boolean; // true when < 30%
}

export function ProgressBar({ value, urgent }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));

  const barColor = urgent
    ? "bg-red-500"
    : clamped > 60
    ? "bg-emerald-500"
    : "bg-orange-400";

  return (
    <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-1000 ease-linear ${barColor}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
