'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, Award, ShieldCheck } from 'lucide-react';
import { type CertificateItem } from '@/data/portfolioData';
import { CertificateCardVisual } from './CertificateCardVisual';

interface CertificateModalProps {
  cert: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ cert, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!cert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [cert, onClose]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={cert.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 310, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[var(--hairline-strong)] bg-[var(--bg)] shadow-[var(--shadow-lg)] max-h-[92vh] overflow-y-auto"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-4">
              <div className="flex items-center gap-2.5 font-code text-[11px] uppercase tracking-[0.15em] text-[var(--ink-muted)]">
                <Award className="h-4 w-4" style={{ color: cert.accent }} />
                <span>Certificate {cert.index}</span>
                <span>·</span>
                <span>{cert.year}</span>
              </div>
              <button
                onClick={onClose}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--hairline-strong)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Full Visual Diploma Preview */}
            <div className="aspect-[16/10] w-full border-b border-[var(--hairline)]">
              <CertificateCardVisual cert={cert} large />
            </div>

            {/* Details Footer */}
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)]">
                  {cert.title}
                </h3>
                <p className="mt-1 font-code text-xs text-[var(--ink-secondary)]">
                  Issued by {cert.issuer} · {cert.serialId ?? `DB-${cert.year}-${cert.index}`}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] max-w-xl">
                  {cert.detail}
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-2">
                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-code text-xs font-bold uppercase tracking-[0.14em] text-[#0B0B0A] hover:scale-[1.03] transition-transform"
                  >
                    Verify Live <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] px-4 py-2 font-code text-[11px] uppercase tracking-[0.13em] text-[var(--ink-secondary)]">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Verified Honor
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

