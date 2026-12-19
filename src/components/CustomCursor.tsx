'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);

  const springConfig = { damping: 28, stiffness: 320, mass: 0.45 };
  const x = useSpring(-100, springConfig);
  const y = useSpring(-100, springConfig);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"]');

      if (cursorHost) {
        setLabel(cursorHost.getAttribute('data-cursor'));
      } else if (interactive) {
        setLabel('•');
      } else {
        setLabel(null);
      }
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [x, y]);

  if (!enabled) return null;

  const isExpanded = Boolean(label && label !== '•');

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120] hidden md:flex items-center justify-center rounded-full"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        width: isExpanded ? 86 : label === '•' ? 32 : 12,
        height: isExpanded ? 86 : label === '•' ? 32 : 12,
        scale: pressed ? 0.85 : 1,
        backgroundColor: isExpanded
          ? 'var(--accent)'
          : label === '•'
            ? 'rgba(255, 77, 41, 0.16)'
            : 'var(--accent)',
        border: label === '•' ? '1px solid var(--accent)' : '1px solid transparent',
      }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      {isExpanded && (
        <span className="font-code text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0B0B0A] text-center px-1 leading-tight">
          {label}
        </span>
      )}
    </motion.div>
  );
}

