import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export default function CustomCursor() {
  const enabled = useMediaQuery('(pointer: fine) and (min-width: 900px)');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const x = useMotionValue(-100); const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 32 }); const sy = useSpring(y, { stiffness: 500, damping: 32 });
  const [label, setLabel] = useState(''); const labelRef = useRef('');
  useEffect(() => {
    if (!enabled || reduced) return;
    const move = e => { x.set(e.clientX); y.set(e.clientY); const next = e.target.closest('[data-cursor]')?.dataset.cursor || (e.target.closest('a,button') ? '•' : ''); if (next !== labelRef.current) { labelRef.current = next; setLabel(next); } };
    window.addEventListener('mousemove', move); return () => window.removeEventListener('mousemove', move);
  }, [enabled, reduced, x, y]);
  if (!enabled || reduced) return null;
  return <><motion.div className="cursor-dot" style={{ x, y }} /><motion.div className={`cursor-ring ${label ? 'active' : ''}`} style={{ x: sx, y: sy }}>{label}</motion.div></>;
}
