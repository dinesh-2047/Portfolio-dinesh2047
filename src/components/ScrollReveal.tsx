'use client';

import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';

const EXPO_EASE = [0.19, 1, 0.22, 1] as const;

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

/**
 * Mask-clipped word-by-word flying text reveal — replays smoothly on every scroll up & down.
 */
export function SplitText({
  text,
  className = '',
  delay = 0,
  stagger = 0.06,
}: SplitTextProps) {
  const words = text.split(' ');
  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom pb-[0.1em]">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '130%', opacity: 0, rotate: 4 }}
            whileInView={{ y: '0%', opacity: 1, rotate: 0 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{
              duration: 0.85,
              delay: delay + idx * stagger,
              ease: EXPO_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Section eyebrow with smooth letter-spacing tightening + horizontal fly-in (replays on scroll).
 */
export function EyebrowReveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -32, letterSpacing: '0.38em' }}
      whileInView={{ opacity: 1, x: 0, letterSpacing: '0.18em' }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.85, ease: EXPO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScrubWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [14, 0]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block mr-[0.28em] will-change-[opacity,transform]">
      {word}
    </motion.span>
  );
}

/**
 * Awwwards-style scroll-scrubbed word-by-word illumination manifesto (works bi-directionally).
 */
export function ScrubOpacityText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 88%', 'end 42%'],
  });
  const words = text.split(' ');

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = start + 1 / words.length;
        return (
          <ScrubWord
            key={`${word}-${idx}`}
            word={word}
            range={[start, Math.min(1, end + 0.05)]}
            progress={scrollYProgress}
          />
        );
      })}
    </p>
  );
}

interface SlideInProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up';
  distance?: number;
  delay?: number;
  className?: string;
}

/**
 * Smooth directional flying entrance animation — replays on every scroll up & down.
 */
export function SlideIn({
  children,
  direction = 'up',
  distance = 44,
  delay = 0,
  className = '',
}: SlideInProps) {
  const initial =
    direction === 'left'
      ? { x: -distance, opacity: 0 }
      : direction === 'right'
        ? { x: distance, opacity: 0 }
        : { y: distance, opacity: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ x: 0, y: 0, opacity: 1 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.78, delay, ease: EXPO_EASE }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Unclipped wrapper drives IntersectionObserver reliably while inner panel wipes open smoothly.
 */
export function CurtainReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 'some' });

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={false}
        animate={
          inView
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 }
            : { clipPath: 'inset(0% 0% 24% 0%)', opacity: 0, y: 28 }
        }
        transition={{ duration: 0.85, delay, ease: EXPO_EASE }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * True 3D perspective scroll-unfold + interactive cursor tilt + subtle light sheen (replays on scroll).
 */
export function Tilt3DCard({
  children,
  className = '',
  delay = 0,
  onClick,
  cursorLabel,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  onClick?: () => void;
  cursorLabel?: string;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 22 });
  const sy = useSpring(my, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const glowX = useTransform(sx, [-0.5, 0.5], ['15%', '85%']);
  const glowY = useTransform(sy, [-0.5, 0.5], ['15%', '85%']);
  const sheen = useMotionTemplate`radial-gradient(360px circle at ${glowX} ${glowY}, rgba(255,77,41,0.12), transparent 65%)`;
  const [hovered, setHovered] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      onClick={onClick}
      data-cursor={cursorLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 54, rotateX: 14, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.88, delay, ease: EXPO_EASE }}
      style={{
        transformPerspective: 1100,
        rotateX: hovered ? rotateX : 0,
        rotateY: hovered ? rotateY : 0,
      }}
      className={`relative will-change-transform ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: sheen, opacity: hovered ? 1 : 0 }}
        className="pointer-events-none absolute inset-0 z-20 rounded-3xl transition-opacity duration-300"
      />
      {children}
    </motion.article>
  );
}

/**
 * Staggered 3D perspective card flip-swing reveal — replays every time you scroll past.
 */
export function FlipCard3D({
  children,
  className = '',
  delay = 0,
  onClick,
  cursorLabel,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  onClick?: () => void;
  cursorLabel?: string;
}) {
  return (
    <motion.button
      type="button"
      layout
      onClick={onClick}
      data-cursor={cursorLabel}
      initial={{ opacity: 0, y: 42, rotateY: -18, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.82, delay, ease: EXPO_EASE }}
      whileHover={{ y: -6, scale: 1.015 }}
      style={{ transformPerspective: 950 }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.button>
  );
}

/**
 * Animated number count-up roll — resets when scrolled out and replays every visit!
 */
export function RollCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.3 });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) {
      setDisplay('0');
      return;
    }
    const controls = animate(0, value, {
      duration: 1.15,
      ease: EXPO_EASE,
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplay(latest.toFixed(decimals));
        } else {
          setDisplay(Math.round(latest).toLocaleString('en-US'));
        }
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

interface RevealRuleProps {
  className?: string;
  accent?: boolean;
}

/**
 * Scroll-triggered horizontal hairline divider drawing smoothly left-to-right (replays on scroll).
 */
export function RevealRule({ className = '', accent = false }: RevealRuleProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9, ease: EXPO_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={`h-[1.5px] w-full ${accent ? 'bg-[var(--accent)]' : 'bg-[var(--hairline-strong)]'} ${className}`}
    />
  );
}

interface ScrollScrubBandProps {
  text: string;
  direction?: 'left' | 'right';
}

/**
 * Continuous scroll-scrubbed kinetic display typography band.
 */
export function ScrollScrubBand({ text, direction = 'left' }: ScrollScrubBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'left' ? ['6%', '-18%'] : ['-18%', '6%']
  );

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden border-y border-[var(--hairline)] py-4 sm:py-5 select-none">
      <motion.div style={{ x }} className="flex whitespace-nowrap gap-10 will-change-transform">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="font-display font-extrabold uppercase tracking-[-0.04em] text-[clamp(2rem,5vw,4.4rem)] leading-none text-outline"
          >
            {text} <span className="text-[var(--accent)] mx-4">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
