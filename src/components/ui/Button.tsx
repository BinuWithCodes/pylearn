import { motion, type HTMLMotionProps, type Variants } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'accent';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  children?: ReactNode;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs gap-1.5',
  md: 'px-4 py-2 text-sm gap-2',
  lg: 'px-5 py-2.5 text-base gap-2.5',
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand-copper text-white hover:brightness-110 font-semibold shadow-sm',
  accent: 'bg-led-cyan text-text-inverse hover:brightness-110 font-semibold shadow-sm',
  secondary:
    'bg-surface-panel border border-surface-border text-text-primary hover:bg-surface-panel-hover hover:border-surface-border-hover font-medium',
  ghost: 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-panel-hover font-medium',
};

const tapVariants: Variants = {
  tap: { scale: 0.98 },
};

export function Button({ variant = 'secondary', size = 'md', icon, children, className = '', ...props }: ButtonProps) {
  const reduced = useReducedMotion();

  return (
    <motion.button
      whileTap={reduced ? undefined : 'tap'}
      variants={tapVariants}
      className={`
        inline-flex items-center justify-center rounded-md font-ui
        transition-all duration-fast
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-copper
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </motion.button>
  );
}
