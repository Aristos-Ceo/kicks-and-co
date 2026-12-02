'use client';
import Link from 'next/link';
import type { PointerEvent, ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
export default function MagneticLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 210, damping: 18, mass: .25 });
  const springY = useSpring(y, { stiffness: 210, damping: 18, mass: .25 });
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * .12);
    y.set((event.clientY - rect.top - rect.height / 2) * .12);
  }
  function reset() { x.set(0); y.set(0); }
  if (reduceMotion) return <Link href={href} className={className}>{children}</Link>;
  return <motion.div className="magnetic-link-wrap" style={{ x: springX, y: springY }} onPointerMove={move} onPointerLeave={reset}><Link href={href} className={className}>{children}</Link></motion.div>;
}
