'use client';

import { useState } from 'react';
import { type CertificateItem, PROFILE } from '@/data/portfolioData';

interface CertificateCardVisualProps {
  cert: CertificateItem;
  large?: boolean;
}

export function CertificateCardVisual({ cert, large = false }: CertificateCardVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  // Automatically renders a real uploaded certificate image if provided in portfolioData.ts
  if (cert.imageUrl && !imgFailed) {
    return (
      <div className={`relative h-full w-full overflow-hidden flex items-center justify-center ${large ? 'bg-[#0C0B0A] p-3 sm:p-5' : 'bg-[#11100E] p-1.5'}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cert.imageUrl}
          alt={cert.title}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain object-center rounded-lg"
        />
      </div>
    );
  }

  // Bespoke studio-grade archival diploma visual (looks crisp in both dark & light themes)
  return (
    <div
      className={`relative h-full w-full overflow-hidden select-none flex flex-col justify-between ${
        large ? 'p-8 sm:p-11' : 'p-4 sm:p-5'
      }`}
      style={{
        background:
          'linear-gradient(145deg, #161411 0%, #0E0D0B 52%, #171411 100%)',
      }}
    >
      {/* Subtle geometric guilloché corner rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 260"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id={`grid-${cert.id}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke={cert.accent}
              strokeWidth="0.4"
            />
          </pattern>
        </defs>
        <rect width="400" height="260" fill={`url(#grid-${cert.id})`} />
        <circle cx="360" cy="40" r="90" fill="none" stroke={cert.accent} strokeWidth="0.7" />
        <circle cx="360" cy="40" r="68" fill="none" stroke="#E6D3B3" strokeWidth="0.4" strokeDasharray="3 4" />
        <circle cx="40" cy="240" r="85" fill="none" stroke="#E6D3B3" strokeWidth="0.5" />
      </svg>

      {/* Ambient corner foil glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full blur-2xl opacity-30"
        style={{ background: cert.accent }}
      />

      {/* Double archival certificate border frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-xl border border-[#E6D3B3]/25 ${
          large ? 'inset-4 sm:inset-5' : 'inset-2.5'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-lg border ${
          large ? 'inset-5.5 sm:inset-7' : 'inset-3.5'
        }`}
        style={{ borderColor: `${cert.accent}44` }}
      />

      {/* Top Strip: Issuer Crest + Serial */}
      <div className={`relative z-10 flex items-start justify-between gap-2 ${large ? 'px-4 pt-3' : 'px-2 pt-1.5'}`}>
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center justify-center rounded-md border font-code font-bold tracking-wider ${
              large ? 'h-10 px-3 text-xs' : 'h-6 px-2 text-[9px]'
            }`}
            style={{
              borderColor: `${cert.accent}80`,
              backgroundColor: `${cert.accent}1a`,
              color: cert.accent,
            }}
          >
            {cert.emblem ?? cert.badge.slice(0, 6)}
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={`font-code uppercase tracking-[0.16em] text-[#E6D3B3]/80 ${
                large ? 'text-[10px]' : 'text-[7px]'
              }`}
            >
              Certificate of {cert.category === 'Competition' ? 'Excellence' : 'Achievement'}
            </span>
            <span
              className={`font-code text-[#9A9488] mt-1 ${
                large ? 'text-[10px]' : 'text-[7px]'
              }`}
            >
              {cert.issuer}
            </span>
          </div>
        </div>

        <span
          className={`font-code uppercase tracking-[0.14em] rounded-full px-2 py-0.5 font-semibold shrink-0 ${
            large ? 'text-[10px] px-3 py-1' : 'text-[7px]'
          }`}
          style={{
            backgroundColor: cert.accent,
            color: '#0B0B0A',
          }}
        >
          {cert.badge}
        </span>
      </div>

      {/* Center Diploma Typography */}
      <div className={`relative z-10 text-center ${large ? 'my-8 px-6' : 'my-2 px-3'}`}>
        <div
          className={`font-code uppercase tracking-[0.22em] text-[#9A9488] ${
            large ? 'text-[11px] mb-2' : 'text-[6.5px] mb-1'
          }`}
        >
          Proudly Presented To
        </div>
        <div
          className={`font-display font-extrabold tracking-tight text-[#F3EFE6] ${
            large ? 'text-3xl sm:text-5xl' : 'text-base sm:text-lg'
          }`}
        >
          {PROFILE.name}
        </div>
        <div
          className={`mx-auto mt-1.5 h-px ${large ? 'w-40 mb-4' : 'w-16 mb-2'}`}
          style={{ backgroundColor: cert.accent }}
        />
        <div
          className={`font-display font-semibold text-[#E6D3B3] leading-snug line-clamp-2 ${
            large ? 'text-lg sm:text-2xl max-w-xl mx-auto' : 'text-[10.5px] sm:text-[11.5px]'
          }`}
        >
          {cert.title}
        </div>
      </div>

      {/* Bottom Seal & Signature Rail */}
      <div
        className={`relative z-10 flex items-end justify-between border-t border-[#E6D3B3]/15 ${
          large ? 'mx-4 pt-4 pb-2' : 'mx-2 pt-2 pb-1'
        }`}
      >
        <div className="flex flex-col">
          <span
            className={`font-code uppercase tracking-[0.14em] text-[#9A9488] ${
              large ? 'text-[9px]' : 'text-[6px]'
            }`}
          >
            Credential ID
          </span>
          <span
            className={`font-code font-semibold text-[#F3EFE6]/85 tabular-nums ${
              large ? 'text-xs mt-0.5' : 'text-[7.5px]'
            }`}
          >
            {cert.serialId ?? `DB-${cert.year}-${cert.index}`}
          </span>
        </div>

        {/* Geometric Official Seal */}
        <div
          className={`flex items-center justify-center rounded-full border-2 font-code font-bold ${
            large ? 'h-12 w-12 text-[10px]' : 'h-7 w-7 text-[7px]'
          }`}
          style={{
            borderColor: cert.accent,
            color: cert.accent,
            boxShadow: `inset 0 0 0 2px #0E0D0B, 0 0 18px -6px ${cert.accent}`,
          }}
        >
          {cert.year.slice(-2)}★
        </div>
      </div>
    </div>
  );
}

