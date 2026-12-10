interface AvatarProps {
  initials: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'teal' | 'blue';
}

const sizeClasses = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
};

export function Avatar({ initials, size = 'md', tone = 'teal' }: AvatarProps) {
  return (
    <span
      className={`flex flex-shrink-0 items-center justify-center rounded-full font-semibold ${
        sizeClasses[size]
      } ${
        tone === 'teal'
          ? 'bg-primary-100 text-primary-700'
          : 'bg-secondary-100 text-secondary-700'
      }`}
    >
      {initials}
    </span>
  );
}
