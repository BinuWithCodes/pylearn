import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { ReactNode } from 'react';

interface AnimatedTransitionProps {
  children: ReactNode;
  show?: boolean;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
}

const directionVariants = {
  up: { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 } },
  down: { initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 20 } },
  left: { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -20 } },
  right: { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 20 } },
  fade: { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } },
};

const staticVariants = {
  initial: {},
  animate: {},
  exit: {},
};

export function AnimatedTransition({ children, show = true, className = '', direction = 'fade' }: AnimatedTransitionProps) {
  const reduced = useReducedMotion();
  const variants = reduced ? staticVariants : directionVariants[direction];

  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          initial="initial"
          animate="animate"
          exit="exit"
          variants={variants}
          transition={{ duration: reduced ? 0 : 0.3, ease: [0.4, 0, 0.2, 1] }}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
