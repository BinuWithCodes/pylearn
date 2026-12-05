import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { ReactNode, KeyboardEvent } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', hoverable = false, onClick }: CardProps) {
  const reduced = useReducedMotion();
  const isInteractive = hoverable || !!onClick;

  return (
    <motion.div
      whileHover={isInteractive && !reduced ? { y: -1 } : undefined}
      transition={{ duration: 0.16 }}
      onClick={onClick}
      className={`
        bg-surface-panel border border-surface-border rounded-lg p-4
        ${isInteractive ? 'cursor-pointer hover:border-surface-border-hover hover:bg-surface-panel-hover/60 transition-colors' : ''}
        ${className}
      `}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e: KeyboardEvent<HTMLDivElement>) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
