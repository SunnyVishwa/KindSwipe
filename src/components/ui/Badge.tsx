import type { ReactNode } from 'react';

type BadgeTone = 'teal' | 'blue' | 'amber' | 'rose' | 'green' | 'slate';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  icon?: ReactNode;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  teal: 'bg-primary-50 text-primary-700 ring-primary-100',
  blue: 'bg-secondary-50 text-secondary-700 ring-secondary-100',
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
  rose: 'bg-rose-50 text-rose-700 ring-rose-100',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  slate: 'bg-slate-100 text-slate-600 ring-slate-200',
};

export function Badge({ children, tone = 'slate', icon, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${toneClasses[tone]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
