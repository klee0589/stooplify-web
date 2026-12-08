import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Rotating label for the hero photo card: the same neighborhood scene, named the
// way different parts of the country name it.
const LABELS = ['Garage Sale', 'Stoop Sale', 'Yard Sale'];
const HOLD_MS = 2200;
const ease = [0.22, 1, 0.36, 1];

export default function HeroFlipLabel({ className = '' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % LABELS.length);
    }, HOLD_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className={`relative block h-[1.15em] [perspective:600px] ${className}`}>
      <span className="sr-only">Garage sales, stoop sales, and yard sales</span>
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={LABELS[index]}
          aria-hidden="true"
          initial={{ opacity: 0, rotateX: -70, y: 6 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          exit={{ opacity: 0, rotateX: 70, y: -6 }}
          transition={{ duration: 0.45, ease }}
          className="absolute inset-0 block origin-center"
        >
          {LABELS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}