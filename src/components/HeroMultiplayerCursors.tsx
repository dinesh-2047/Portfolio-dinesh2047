'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface CollabCursor {
  id: string;
  name: string;
  color: string;
  task: string;
  pathX: string[];
  pathY: string[];
  times: number[];
  box?: { left: string; top: string; width: string; height: string; showAt: number; hideAt: number };
}

const CURSORS: CollabCursor[] = [
  {
    id: 'c-dinesh',
    name: 'Dinesh',
    color: '#FF4D29',
    task: 'DINESH',
    pathX: ['-8%', '18%', '30%', '22%', '-10%'],
    pathY: ['18%', '24%', '28%', '16%', '-8%'],
    times: [0, 0.25, 0.55, 0.8, 1],
    box: { left: '10%', top: '12%', width: '80%', height: '30%', showAt: 0.22, hideAt: 0.65 },
  },
  {
    id: 'c-layout',
    name: 'Layout',
    color: '#3B82F6',
    task: 'Portrait',
    pathX: ['106%', '62%', '52%', '68%', '108%'],
    pathY: ['22%', '36%', '46%', '30%', '14%'],
    times: [0, 0.28, 0.56, 0.82, 1],
    box: { left: '34%', top: '6%', width: '32%', height: '78%', showAt: 0.3, hideAt: 0.68 },
  },
  {
    id: 'c-type',
    name: 'Type',
    color: '#2CC5A8',
    task: 'BHARDWAJ',
    pathX: ['-6%', '36%', '68%', '76%', '108%'],
    pathY: ['86%', '74%', '76%', '84%', '92%'],
    times: [0, 0.3, 0.6, 0.84, 1],
    box: { left: '14%', top: '60%', width: '72%', height: '26%', showAt: 0.34, hideAt: 0.72 },
  },
  {
    id: 'c-motion',
    name: 'Motion',
    color: '#E8A838',
    task: 'Polish',
    pathX: ['102%', '54%', '46%', '26%', '-10%'],
    pathY: ['96%', '92%', '89%', '95%', '104%'],
    times: [0, 0.32, 0.62, 0.86, 1],
  },
];

function CursorPointer({ color }: { color: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
    >
      <path
        d="M4.2 3.2L19.6 10.4L12.6 12.6L10.4 19.6L4.2 3.2Z"
        fill={color}
        stroke="#0B0B0A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroMultiplayerCursors() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    setActive(true);
    const timer = setTimeout(() => setActive(false), 4300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
        >
          {/* Figma-style transient bounding selection frames */}
          {CURSORS.filter((c) => c.box).map((c) => {
            const box = c.box!;
            return (
              <motion.div
                key={`${c.id}-box`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{
                  opacity: [0, 0.9, 0.9, 0],
                  scale: [0.96, 1, 1, 1.01],
                }}
                transition={{
                  duration: 3.9,
                  times: [0, box.showAt, box.hideAt, 0.92],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute hidden sm:block rounded-sm"
                style={{
                  left: box.left,
                  top: box.top,
                  width: box.width,
                  height: box.height,
                  border: `1.5px solid ${c.color}`,
                }}
              >
                {/* Crisp corner handles */}
                {['-left-1 -top-1', '-right-1 -top-1', '-left-1 -bottom-1', '-right-1 -bottom-1'].map(
                  (pos) => (
                    <span
                      key={pos}
                      className={`absolute ${pos} h-2 w-2 rounded-[1px] bg-[var(--bg)]`}
                      style={{ border: `1.5px solid ${c.color}` }}
                    />
                  )
                )}
                <span
                  className="absolute -top-5 left-0 rounded px-1.5 py-0.5 font-code text-[9px] font-bold uppercase tracking-wider text-[#0B0B0A]"
                  style={{ backgroundColor: c.color }}
                >
                  {c.task}
                </span>
              </motion.div>
            );
          })}

          {/* Gliding multiplayer cursors */}
          {CURSORS.map((c, idx) => (
            <motion.div
              key={c.id}
              initial={{ left: c.pathX[0], top: c.pathY[0], opacity: 0 }}
              animate={{
                left: c.pathX,
                top: c.pathY,
                opacity: [0, 1, 1, 1, 0],
              }}
              transition={{
                duration: 3.8,
                delay: idx * 0.08,
                times: c.times,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute flex flex-col items-start"
            >
              <CursorPointer color={c.color} />
              <span
                className="ml-3 -mt-1 rounded-full px-2.5 py-0.5 font-code text-[10px] font-bold tracking-wide text-[#0B0B0A] shadow-lg whitespace-nowrap"
                style={{ backgroundColor: c.color }}
              >
                {c.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

