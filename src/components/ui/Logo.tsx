import { HeartHandshake } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  dark?: boolean;
}

const sizeClasses = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-2xl',
};

const iconSizes = {
  sm: 'h-7 w-7',
  md: 'h-8 w-8',
  lg: 'h-11 w-11',
};

export function Logo({ size = 'md', dark = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-sm shadow-primary-600/30 ${
          iconSizes[size]
        }`}
      >
        <HeartHandshake
          className={`${size === 'lg' ? 'h-6 w-6' : 'h-4.5 w-4.5'} text-white`}
          strokeWidth={2.2}
        />
      </span>
      <span
        className={`font-display font-bold tracking-tight ${sizeClasses[size]} ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        Kind<span className="text-primary-600">Swipe</span>
      </span>
    </span>
  );
}
