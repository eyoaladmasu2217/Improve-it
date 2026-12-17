interface LogoMarkProps {
  size?: number;
  color?: string;
  className?: string;
}

export function LogoMark({ size = 28, color = 'currentColor', className }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Abstract "improve" mark: three ascending rounded bars + a dot, forming a subtle i/rising signal */}
      <rect x="6" y="16" width="4.5" height="10" rx="2.25" fill={color} opacity="0.35" />
      <rect x="13.75" y="10.5" width="4.5" height="15.5" rx="2.25" fill={color} opacity="0.65" />
      <rect x="21.5" y="5" width="4.5" height="21" rx="2.25" fill={color} />
      <circle cx="8.25" cy="10.25" r="2.5" fill={color} />
    </svg>
  );
}

export function LogoWordmark({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const color = tone === 'dark' ? '#1C1917' : '#F7F6F3';
  const muted = tone === 'dark' ? '#1C1917' : '#F7F6F3';
  return (
    <span className={`inline-flex items-center gap-2.5 ${className || ''}`} aria-label="Improve-it">
      <LogoMark size={30} color={color} />
      <span
        className="font-sans text-[20px] font-semibold tracking-[-0.02em]"
        style={{ color: muted }}
      >
        Improve<span style={{ opacity: 0.45 }}>-it</span>
      </span>
    </span>
  );
}