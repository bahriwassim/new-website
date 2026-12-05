'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return <motion.div
    className={className}
    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: .15 }}
    transition={{ duration: reduceMotion ? 0 : .55, delay: reduceMotion ? 0 : delay, ease: [.22, 1, .36, 1] }}
  >{children}</motion.div>;
}
