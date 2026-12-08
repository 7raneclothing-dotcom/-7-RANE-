interface FourCirclesProps {
  filled?: number;
  size?: 'sm' | 'md' | 'lg';
  theme?: 'light' | 'dark';
  label?: string;
}

export function FourCircles({
  filled = 4,
  size = 'sm',
  theme = 'light',
  label,
}: FourCirclesProps) {
  const sizeClass =
    size === 'lg' ? 'w-3 h-3' : size === 'md' ? 'w-2 h-2' : 'w-1.5 h-1.5';
  const gapClass = size === 'lg' ? 'gap-1.5' : 'gap-1';

  const filledClass = theme === 'dark' ? 'bg-dark-on-surface' : 'bg-light-primary';
  const emptyClass =
    theme === 'dark'
      ? 'border border-dark-outline bg-transparent'
      : 'border border-light-outline bg-transparent';

  return (
    <span
      className={`inline-flex items-center shrink-0 ${gapClass}`}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {[0, 1, 2, 3].map((index) => (
        <span
          key={index}
          className={`${sizeClass} rounded-full ${
            index < filled ? filledClass : emptyClass
          }`}
        />
      ))}
    </span>
  );
}
