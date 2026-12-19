'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, Github, Layers, CheckCircle2 } from 'lucide-react';
import { ProjectItem } from '@/data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex justify-end bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-[var(--hairline-strong)] bg-[var(--bg)] p-6 sm:p-10 shadow-[var(--shadow-lg)]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-5">
              <div className="flex items-center gap-3 font-code text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                <span className="text-[var(--accent)]">CASE {project.index}</span>
                <span>/</span>
                <span>{project.category}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>
              <button
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visual Stage */}
            <div className="mt-6 h-56 overflow-hidden rounded-2xl border border-[var(--hairline-strong)]">
              <ProjectVisual project={project} />
            </div>

            {/* Header */}
            <div className="mt-7">
              <h3 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--ink)]">
                {project.title}
              </h3>
              <p className="mt-1.5 font-editorial italic text-2xl text-[var(--ink-secondary)]">
                {project.subtitle}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                {project.summary}
              </p>
            </div>

            {/* Impact Metrics Strip */}
            <div className="mt-7 grid grid-cols-3 gap-3 border-y border-[var(--hairline)] py-5">
              {project.impact.map((m) => (
                <div key={m.label}>
                  <div className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    {m.label}
                  </div>
                  <div className="mt-1 font-display text-xl font-bold tabular-nums text-[var(--ink)]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Deep Dive */}
            <div className="mt-7 space-y-6">
              <div>
                <h4 className="font-code text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] mb-2">
                  01 · The Problem
                </h4>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">{project.problem}</p>
              </div>
              <div>
                <h4 className="font-code text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] mb-2 flex items-center gap-2">
                  <Layers className="h-3.5 w-3.5" /> 02 · Architecture &amp; Approach
                </h4>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.architecture}
                </p>
              </div>
              <div>
                <h4 className="font-code text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] mb-3">
                  03 · Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-code text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2.5">
                  Stack &amp; Tooling
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-code text-[11px] text-[var(--ink)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer CTAs */}
            <div className="mt-9 flex flex-wrap gap-3 border-t border-[var(--hairline)] pt-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-code text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0A] transition-transform hover:scale-[1.03]"
                >
                  Open Live App <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-6 py-3 font-code text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" /> View Source
                </a>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

