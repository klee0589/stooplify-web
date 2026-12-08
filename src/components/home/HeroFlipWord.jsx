import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Airport-style split-flap board for the hero headline: fixed character slots,
// each one flapping over in sequence, the way a departure board rolls over.
// Only the type of sale flips; "SALES" stays put like a fixed line on the board.
const WORDS = ['STOOP', 'GARAGE', 'YARD', 'FLEA'];
const SUFFIX = 'SALES';
const SLOTS = Math.max(...WORDS.map((word) => word.length));
const HOLD_MS = 2600;
const SLOT_STAGGER_MS = 55;
const ease = [0.22, 1, 0.36, 1];

const cellClass =
  'inline-flex h-[1.16em] w-[0.68em] items-center justify-center overflow-hidden rounded-[0.09em] bg-primary text-primary-foreground';

function Slot({ char, index, animate }) {
  const [shown, setShown] = useState(char);
  const [flip, setFlip] = useState(0);

  useEffect(() => {
    if (char === shown) return;
    const timer = setTimeout(() => {
      setShown(char);
      setFlip((n) => n + 1);
    }, index * SLOT_STAGGER_MS);
    return () => clearTimeout(timer);
  }, [char, shown, index]);

  // Unused slots keep their width so the fixed "SALES" never shifts.
  if (char === ' ') return <span className="h-[1.16em] w-[0.68em]" aria-hidden="true" />;

  return (
    <span className={`${cellClass} [perspective:420px]`}>
      <motion.span
        key={flip}
        initial={flip === 0 || !animate ? false : { rotateX: -90, opacity: 0.4 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease }}
        className="block leading-none"
      >
        {shown === ' ' ? '\u00A0' : shown}
      </motion.span>
    </span>
  );
}

export default function HeroFlipWord({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((n) => (n + 1) % WORDS.length), HOLD_MS);
    return () => clearInterval(timer);
  }, []);

  const word = WORDS[index].padEnd(SLOTS, ' ');

  return (
    <span className={`inline-flex items-center align-middle font-mono font-bold tracking-tight text-[1.75rem] sm:text-[2.2rem] lg:text-[2.5rem] ${className}`}>
      <span className="sr-only">{`${WORDS[index].toLowerCase()} sales`}</span>
      <span aria-hidden="true" className="inline-flex items-center gap-[0.055em]">
        {word.split('').map((char, i) => (
          <Slot key={i} char={char} index={i} animate={!reduceMotion} />
        ))}
        <span className="ml-[0.09em] inline-flex items-center gap-[0.055em]">
          {SUFFIX.split('').map((char, i) => (
            <span key={i} className={cellClass}>
              <span className="block leading-none">{char}</span>
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}