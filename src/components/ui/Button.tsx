import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-[4px] font-medium transition-all duration-200 whitespace-nowrap select-none disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary:
    'bg-[#1C1917] text-[#F7F6F3] hover:bg-[#3A3633] active:translate-y-px',
  secondary:
    'bg-[#EAE7E1] text-[#1C1917] hover:bg-[#E0DCD5] active:translate-y-px',
  ghost:
    'bg-transparent text-[#1C1917] hover:bg-[#EAE7E1]/70',
  outline:
    'bg-transparent text-[#1C1917] border border-[#CFCBC5] hover:border-[#8F8B86] hover:bg-white/40',
};

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-[14px]',
  lg: 'h-12 px-7 text-[15px]',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  to: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

export function ButtonLink({ to, variant = 'primary', size = 'md', className = '', children, onClick }: ButtonLinkProps) {
  return (
    <Link to={to} onClick={onClick} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </Link>
  );
}