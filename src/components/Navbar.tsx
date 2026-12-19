'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Moon, Sun, Menu, X, ArrowUpRight, Github } from 'lucide-react';
import { PROFILE } from '@/data/portfolioData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'cp', label: 'CP Arena' },
  { id: 'achievements', label: 'Honors' },
  { id: 'certificates', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrollPct, setScrollPct] = useState(0);
  const [active, setActive] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      setScrollPct(pct);
      setScrolled(window.scrollY > 40);

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= 190) {
          setActive(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: { offset?: number }) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[80] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div
            className={`relative flex items-center justify-between rounded-full px-4 sm:px-6 h-14 transition-all duration-500 ${
              scrolled
                ? 'surface-glass shadow-[0_12px_40px_-16px_rgba(0,0,0,0.45)]'
                : 'bg-transparent border border-transparent'
            }`}
          >
            {/* Brand Wordmark */}
            <button
              onClick={() => jumpTo('top')}
              className="group flex items-center gap-2.5 text-left cursor-pointer"
              aria-label="Scroll to top"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] font-display font-extrabold text-[15px] text-[var(--ink)] transition-colors group-hover:border-[var(--accent)]">
                D<span className="text-[var(--accent)]">.</span>
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-sm font-bold tracking-tight text-[var(--ink)]">
                  dinesh<span className="text-[var(--accent)]">.</span>2047
                </span>
                <span className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mt-0.5 hidden sm:block">
                  SOFTWARE ENGINEER
                </span>
              </span>
            </button>

            {/* Desktop Nav */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => jumpTo(item.id)}
                    className={`relative px-3 py-1.5 rounded-full font-code text-[11px] uppercase tracking-[0.13em] transition-colors cursor-pointer ${
                      isActive ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/35 -z-10"
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'paper light' : 'obsidian dark'} theme`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-elevated)]/80 text-[var(--ink)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                title={theme === 'dark' ? 'Switch to Paper Light' : 'Switch to Obsidian Dark'}
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 font-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--bg)] transition-all hover:scale-[1.03] hover:bg-[var(--accent)] hover:text-[#0B0B0A]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] cursor-pointer"
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>

            {/* Reading progress hairline */}
            <div
              className="pointer-events-none absolute bottom-0 left-6 right-6 h-[1.5px] overflow-hidden rounded-full opacity-80"
              aria-hidden="true"
            >
              <div
                className="h-full bg-[var(--accent)] transition-[width] duration-150"
                style={{ width: `${scrollPct}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-20 z-[79] rounded-3xl surface-glass p-6 shadow-[var(--shadow-lg)] lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[var(--hairline)]">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => jumpTo(item.id)}
                  className="flex items-center justify-between py-3.5 text-left cursor-pointer"
                >
                  <span className="font-display text-2xl font-semibold tracking-tight text-[var(--ink)]">
                    {item.label}
                  </span>
                  <span className="font-code text-xs text-[var(--accent)]">0{idx + 1}</span>
                </button>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-3 font-code text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0A]"
              >
                <Github className="h-4 w-4" /> GitHub <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[var(--hairline-strong)] px-4 py-3 font-code text-xs uppercase tracking-[0.14em] text-[var(--ink)]"
              >
                LeetCode
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
