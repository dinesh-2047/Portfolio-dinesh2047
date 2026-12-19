'use client';

import { ProjectItem } from '@/data/portfolioData';

export function ProjectVisual({ project }: { project: ProjectItem }) {
  const { visualType, accent } = project;

  if (visualType === 'transit') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#11100E] p-5 flex flex-col justify-between">
        <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'radial-gradient(rgba(243,239,230,0.22) 1px, transparent 1px)', backgroundSize: '18px 18px' }} />
        <div className="relative flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-code text-[10px] uppercase tracking-[0.14em] text-[#F3EFE6]/80">
            <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: accent }} />
            ROUTE 07 · LIVE TELEMETRY
          </span>
          <span className="font-code text-[10px] text-[#E6D3B3]/70">SOCKET.IO · 420ms</span>
        </div>
        <svg viewBox="0 0 360 150" className="relative w-full h-32">
          <path d="M20 120 C 90 25, 160 130, 230 55 S 310 35, 345 25" fill="none" stroke="rgba(243,239,230,0.14)" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M20 120 C 90 25, 160 130, 230 55 S 310 35, 345 25" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          {[
            { cx: 20, cy: 120, lbl: 'ST-01' },
            { cx: 128, cy: 84, lbl: 'ST-04' },
            { cx: 230, cy: 55, lbl: 'HUB-2' },
            { cx: 345, cy: 25, lbl: 'TERM' },
          ].map((n, i) => (
            <g key={n.lbl}>
              {i === 2 && <circle cx={n.cx} cy={n.cy} r="14" fill={accent} fillOpacity="0.2" />}
              <circle cx={n.cx} cy={n.cy} r={i === 2 ? 6 : 4} fill={i === 2 ? accent : '#F3EFE6'} />
              <text x={n.cx} y={n.cy + (i === 3 ? 18 : -12)} textAnchor="middle" fill="#E6D3B3" fontSize="9" fontFamily="monospace">
                {n.lbl}
              </text>
            </g>
          ))}
        </svg>
        <div className="relative grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
          {[
            ['CAP', '38 / 45'],
            ['ROLES', '05'],
            ['ETA', '04 min'],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="font-code text-[9px] text-[#9A9488]">{k}</div>
              <div className="font-code text-xs font-semibold text-[#F3EFE6] tabular-nums">{v}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visualType === 'map') {
    const seats = Array.from({ length: 16 });
    const booked = new Set([0, 1, 3, 5, 6, 9, 10, 13, 14]);
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#12110E] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-code text-[10px] uppercase tracking-[0.14em]" style={{ color: accent }}>
            CAARVAN · DISPATCH PANEL
          </span>
          <span className="rounded-full border border-white/15 px-2 py-0.5 font-code text-[9px] text-[#F3EFE6]/75">
            WHATSAPP AUTO-TICKET
          </span>
        </div>
        <div className="grid grid-cols-5 gap-3 items-center my-2">
          <div className="col-span-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="font-code text-[9px] text-[#9A9488] mb-2">SEAT LAYOUT · CH→DEL</div>
            <div className="grid grid-cols-4 gap-1.5">
              {seats.map((_, i) => (
                <div
                  key={i}
                  className="h-5 rounded-md border text-[8px] font-code flex items-center justify-center transition-colors"
                  style={{
                    borderColor: booked.has(i) ? accent : 'rgba(243,239,230,0.2)',
                    backgroundColor: booked.has(i) ? `${accent}33` : 'transparent',
                    color: booked.has(i) ? '#F3EFE6' : '#9A9488',
                  }}
                >
                  {String.fromCharCode(65 + Math.floor(i / 4))}
                  {(i % 4) + 1}
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-2 flex flex-col gap-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
              <div className="font-code text-[8px] text-[#9A9488]">GPS LOCK</div>
              <div className="font-code text-[11px] font-semibold text-[#F3EFE6] mt-0.5">30.733° N</div>
              <div className="font-code text-[10px] text-[#9A9488]">76.779° E</div>
            </div>
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5">
              <div className="font-code text-[8px] text-emerald-300">META API</div>
              <div className="font-code text-[10px] font-semibold text-emerald-100 mt-0.5">Ticket Sent ✓</div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-code text-[10px] text-[#9A9488]">
          <span>5 ROLES: ADM · OWN · MGR · DRV · CST</span>
          <span style={{ color: accent }}>LIVE</span>
        </div>
      </div>
    );
  }

  if (visualType === 'qr') {
    const pattern = [
      1, 1, 1, 0, 1, 1, 1,
      1, 0, 1, 1, 1, 0, 1,
      1, 1, 1, 0, 1, 1, 1,
      0, 1, 0, 1, 0, 1, 0,
      1, 1, 1, 1, 0, 1, 1,
      1, 0, 1, 0, 1, 0, 1,
      1, 1, 1, 0, 1, 1, 0,
    ];
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#101211] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-code text-[10px] uppercase tracking-[0.14em]" style={{ color: accent }}>
            INOUT · GATE PASS #2047
          </span>
          <span className="font-code text-[9px] text-[#9A9488]">7-TIER ROUTING</span>
        </div>
        <div className="flex items-center gap-5">
          <div className="relative rounded-xl border border-white/15 bg-[#F3EFE6] p-2.5 shrink-0">
            <div className="grid grid-cols-7 gap-0.5 w-20 h-20">
              {pattern.map((v, i) => (
                <div key={i} className={v ? 'bg-[#0B0B0A]' : 'bg-transparent'} />
              ))}
            </div>
            <div
              className="absolute inset-x-1 h-0.5 animate-pulse"
              style={{ backgroundColor: accent, top: '50%' }}
            />
          </div>
          <div className="flex-1 space-y-1.5 font-code text-[10px]">
            {['STUDENT', 'CLASS INC.', 'HOD / DEAN', 'WARDEN → VC', 'SECURITY QR'].map((step, i) => (
              <div key={step} className="flex items-center justify-between border-b border-white/10 pb-1">
                <span className="text-[#F3EFE6]/85">{step}</span>
                <span style={{ color: i < 4 ? accent : '#E6D3B3' }}>{i < 4 ? '✓' : 'SCAN'}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="font-code text-[9px] text-[#9A9488] flex justify-between">
          <span>AUTO TIME-BASED ESCALATION</span>
          <span className="text-[#F3EFE6]">VERIFIED</span>
        </div>
      </div>
    );
  }

  if (visualType === 'pulse') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#140E0F] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-code text-[10px] uppercase tracking-[0.14em]" style={{ color: accent }}>
            RESQNET · EMERGENCY RADAR
          </span>
          <span className="font-code text-[9px] text-[#F3EFE6]/70">GEO-VERIFIED</span>
        </div>
        <div className="relative flex items-center justify-center h-32">
          <div className="absolute h-28 w-28 rounded-full border opacity-25" style={{ borderColor: accent }} />
          <div className="absolute h-20 w-20 rounded-full border opacity-45" style={{ borderColor: accent }} />
          <div className="absolute h-10 w-10 rounded-full opacity-25 animate-ping" style={{ backgroundColor: accent }} />
          <div className="relative z-10 h-4 w-4 rounded-full" style={{ backgroundColor: accent }} />
          {[
            { label: 'O₂', x: '-68px', y: '-24px' },
            { label: 'B+', x: '64px', y: '-18px' },
            { label: 'WC', x: '46px', y: '34px' },
          ].map((pin) => (
            <span
              key={pin.label}
              className="absolute rounded-full border border-white/25 bg-[#0B0B0A] px-2 py-0.5 font-code text-[9px] font-bold text-[#F3EFE6]"
              style={{ transform: `translate(${pin.x}, ${pin.y})` }}
            >
              {pin.label}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-code text-[10px]">
          <span className="text-[#9A9488]">BLOOD · OXYGEN · WHEELCHAIRS</span>
          <span style={{ color: accent }}>1-TAP CALL</span>
        </div>
      </div>
    );
  }

  if (visualType === 'algo') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#11120E] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-code text-[10px] uppercase tracking-[0.14em]" style={{ color: accent }}>
            ALGORYTH · GRAPH ENGINE
          </span>
          <span className="font-code text-[9px] text-[#9A9488]">43 FORKS</span>
        </div>
        <svg viewBox="0 0 320 120" className="w-full h-28">
          <line x1="160" y1="22" x2="90" y2="62" stroke="rgba(243,239,230,0.2)" strokeWidth="1.5" />
          <line x1="160" y1="22" x2="230" y2="62" stroke={accent} strokeWidth="2" />
          <line x1="90" y1="62" x2="50" y2="100" stroke="rgba(243,239,230,0.2)" strokeWidth="1.5" />
          <line x1="90" y1="62" x2="130" y2="100" stroke="rgba(243,239,230,0.2)" strokeWidth="1.5" />
          <line x1="230" y1="62" x2="195" y2="100" stroke={accent} strokeWidth="2" />
          <line x1="230" y1="62" x2="275" y2="100" stroke="rgba(243,239,230,0.2)" strokeWidth="1.5" />
          {[
            [160, 22, 'O(log n)', true],
            [90, 62, 'DP', false],
            [230, 62, 'BFS', true],
            [50, 100, 'L', false],
            [130, 100, 'R', false],
            [195, 100, '★', true],
            [275, 100, 'T', false],
          ].map(([cx, cy, t, hot]) => (
            <g key={String(t) + cx}>
              <circle
                cx={Number(cx)}
                cy={Number(cy)}
                r={t === 'O(log n)' ? 15 : 11}
                fill={hot ? accent : '#1C1B18'}
                stroke={hot ? accent : 'rgba(243,239,230,0.3)'}
              />
              <text
                x={Number(cx)}
                y={Number(cy) + 3}
                textAnchor="middle"
                fill={hot ? '#0B0B0A' : '#F3EFE6'}
                fontSize={t === 'O(log n)' ? '6.5' : '8'}
                fontWeight="700"
                fontFamily="monospace"
              >
                {t}
              </text>
            </g>
          ))}
        </svg>
        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-code text-[10px] text-[#9A9488]">
          <span>COMPETITIVE DSA WORKSPACE</span>
          <span style={{ color: accent }}>OPEN SOURCE</span>
        </div>
      </div>
    );
  }

  if (visualType === 'network') {
    const bars = [26, 48, 34, 72, 92, 41, 60, 84, 53, 30, 67, 45];
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0E1114] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-code text-[10px] uppercase tracking-[0.14em]" style={{ color: accent }}>
            NETANALYZER · PCAP
          </span>
          <span className="font-code text-[9px] text-rose-300">SYN ALERT ×2</span>
        </div>
        <div className="flex items-end gap-1.5 h-24 pt-4">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{
                height: `${h}%`,
                backgroundColor: h > 80 ? '#FF4D29' : accent,
                opacity: h > 80 ? 0.95 : 0.45,
              }}
            />
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-code text-[10px] text-[#9A9488]">
          <span>SCAPY · NODE · MONGODB</span>
          <span style={{ color: accent }}>FORENSICS</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#12110F] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FF4D29]/80" />
          <span className="h-2 w-2 rounded-full bg-[#E8A838]/80" />
          <span className="h-2 w-2 rounded-full bg-[#2CC5A8]/80" />
        </div>
        <span className="font-code text-[9px] uppercase tracking-[0.14em]" style={{ color: accent }}>
          {project.title}.tsx
        </span>
      </div>
      <div className="font-code text-[11px] leading-relaxed space-y-1 text-[#C9C2B5]">
        <div>
          <span style={{ color: accent }}>export const</span> build = () =&gt; {'{'}
        </div>
        <div className="pl-3">
          stars: <span className="text-[#F3EFE6]">{project.stars ?? 1}</span>, forks:{' '}
          <span className="text-[#F3EFE6]">{project.forks ?? 0}</span>,
        </div>
        <div className="pl-3">
          stack: <span className="text-[#E6D3B3]">[&quot;{project.stack[0]}&quot;]</span>,
        </div>
        <div className="pl-3">
          status: <span className="text-emerald-300">&quot;deployed&quot;</span>
        </div>
        <div>{'}'};</div>
      </div>
      <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-code text-[10px] text-[#9A9488]">
        <span>{project.category.toUpperCase()}</span>
        <span style={{ color: accent }}>{project.year}</span>
      </div>
    </div>
  );
}

