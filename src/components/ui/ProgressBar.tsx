interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  tone?: 'teal' | 'blue';
}

export function ProgressBar({ value, max, className = '', tone = 'teal' }: ProgressBarProps) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`h-2 w-full overflow-hidden rounded-full bg-slate-100 ${className}`}
    >
      <div
        className={`h-full rounded-full transition-all duration-700 ${
          tone === 'teal' ? 'bg-gradient-to-r from-primary-400 to-primary-600' : 'bg-gradient-to-r from-secondary-400 to-secondary-600'
        }`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
