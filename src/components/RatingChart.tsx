'use client';

import { useMemo, useState } from 'react';

export interface RatingPoint {
  t: number;
  r: number;
  rank: number;
  name: string;
}

interface RatingChartProps {
  points: RatingPoint[];
  peak: number;
  accentColor?: string;
  threshold?: number;
  label?: string;
}

export function RatingChart({
  points,
  peak,
  accentColor = 'var(--accent)',
  threshold = 2000,
  label = 'Contest rating progression curve',
}: RatingChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const gradId = useMemo(() => `cpGrad-${label.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12)}`, [label]);

  const chart = useMemo(() => {
    if (!points || points.length < 2) return null;
    const W = 720;
    const H = 220;
    const padX = 46;
    const padY = 26;
    const values = points.map((p) => p.r);
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    const rangePad = Math.max(40, Math.round((maxVal - minVal) * 0.12));
    const minR = Math.max(0, minVal - rangePad);
    const maxR = maxVal + rangePad;

    const toX = (i: number) => padX + (i / (points.length - 1)) * (W - padX * 2);
    const toY = (r: number) => H - padY - ((r - minR) / Math.max(1, maxR - minR)) * (H - padY * 2);

    const coords = points.map((p, i) => ({ ...p, x: toX(i), y: toY(p.r) }));
    const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${H - padY} L${coords[0].x.toFixed(1)},${H - padY} Z`;

    const peakPoint = coords.reduce((best, c) => (c.r > best.r ? c : best), coords[0]);
    const step = Math.max(100, Math.round((maxR - minR) / 3 / 50) * 50);
    const yTicks: number[] = [];
    for (let v = Math.ceil(minR / step) * step; v <= maxR; v += step) {
      yTicks.push(v);
    }
    if (threshold >= minR && threshold <= maxR && !yTicks.includes(threshold)) {
      yTicks.push(threshold);
    }
    yTicks.sort((a, b) => a - b);

    return { W, H, padX, padY, coords, linePath, areaPath, peakPoint, yTicks, toY };
  }, [points, threshold]);

  if (!chart) {
    return (
      <div className="flex h-52 items-center justify-center rounded-2xl border border-[var(--hairline)] font-code text-xs text-[var(--ink-muted)]">
        Contest rating curve will appear once contest history loads.
      </div>
    );
  }

  const active = hoverIdx !== null ? chart.coords[hoverIdx] : chart.coords[chart.coords.length - 1];

  return (
    <div className="relative">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-code text-[11px]">
        <div className="flex flex-wrap items-center gap-2 text-[var(--ink-secondary)]">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accentColor }} />
          <span className="font-semibold text-[var(--ink)]">{active.name}</span>
          <span className="text-[var(--ink-muted)]">·</span>
          <span className="tabular-nums font-semibold" style={{ color: accentColor }}>
            Rating {active.r}
          </span>
          {active.rank > 0 && (
            <>
              <span className="text-[var(--ink-muted)]">·</span>
              <span className="tabular-nums text-[var(--ink-muted)]">
                Rank #{active.rank.toLocaleString()}
              </span>
            </>
          )}
        </div>
        <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Peak {peak} · {points.length} Contests
        </span>
      </div>

      <svg
        viewBox={`0 0 ${chart.W} ${chart.H}`}
        className="w-full h-auto overflow-visible"
        onMouseLeave={() => setHoverIdx(null)}
        role="img"
        aria-label={label}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {chart.yTicks.map((tick) => {
          const y = chart.toY(tick);
          const isHot = tick === threshold;
          return (
            <g key={tick}>
              <line
                x1={chart.padX}
                x2={chart.W - chart.padX}
                y1={y}
                y2={y}
                stroke={isHot ? accentColor : 'var(--hairline)'}
                strokeOpacity={isHot ? 0.55 : 1}
                strokeDasharray={isHot ? '5 4' : '2 4'}
                strokeWidth="1"
              />
              <text
                x={chart.padX - 8}
                y={y + 3.5}
                textAnchor="end"
                fill="var(--ink-muted)"
                fontSize="10"
                fontFamily="var(--font-mono), monospace"
              >
                {tick}
              </text>
            </g>
          );
        })}

        <path d={chart.areaPath} fill={`url(#${gradId})`} />
        <path
          d={chart.linePath}
          fill="none"
          stroke={accentColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        <circle cx={chart.peakPoint.x} cy={chart.peakPoint.y} r="4.5" fill="var(--bg)" stroke={accentColor} strokeWidth="2" />
        <text
          x={chart.peakPoint.x}
          y={chart.peakPoint.y - 10}
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="10"
          fontWeight="600"
          fontFamily="var(--font-mono), monospace"
        >
          PEAK {chart.peakPoint.r}
        </text>

        {active && (
          <g>
            <line
              x1={active.x}
              x2={active.x}
              y1={chart.padY}
              y2={chart.H - chart.padY}
              stroke="var(--hairline-strong)"
              strokeDasharray="3 3"
            />
            <circle cx={active.x} cy={active.y} r="5.5" fill={accentColor} />
            <circle cx={active.x} cy={active.y} r="10" fill={accentColor} fillOpacity="0.2" />
          </g>
        )}

        {chart.coords.map((c, i) => (
          <rect
            key={`${c.t}-${i}`}
            x={c.x - (chart.W - chart.padX * 2) / chart.coords.length / 2}
            y={0}
            width={(chart.W - chart.padX * 2) / chart.coords.length}
            height={chart.H}
            fill="transparent"
            onMouseEnter={() => setHoverIdx(i)}
            className="cursor-crosshair"
          />
        ))}
      </svg>
    </div>
  );
}
