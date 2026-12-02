'use client';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
export default function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return <motion.div initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .32, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}
