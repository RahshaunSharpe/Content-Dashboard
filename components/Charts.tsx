'use client';
import { useId } from 'react';

/* ============================================================
   Bespoke SVG chart kit — hand-built, no chart library.
   Every chart themes off a single `color` prop (hex or oklch).
   ============================================================ */

// Catmull-Rom → cubic bezier for buttery smooth lines
function smoothPath(points: { x: number; y: number }[]): string {
  if (points.length < 2) return '';
  let d = `M ${points[0].x},${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
  }
  return d;
}

/* ── Area chart with glowing line + gradient fill ── */
export function AreaChart({ data, color, height = 120, label }: { data: number[]; color: string; height?: number; label?: string }) {
  const id = useId().replace(/:/g, '');
  const w = 320;
  const h = height;
  const pad = 8;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => ({
    x: pad + (i / (data.length - 1)) * (w - pad * 2),
    y: pad + (1 - (v - min) / range) * (h - pad * 2 - 14),
  }));
  const line = smoothPath(pts);
  const area = `${line} L ${pts[pts.length - 1].x},${h - pad} L ${pts[0].x},${h - pad} Z`;
  const last = pts[pts.length - 1];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} preserveAspectRatio="none" style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`area-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <filter id={`glow-${id}`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <path d={area} fill={`url(#area-${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" filter={`url(#glow-${id})`} />
      {/* End node */}
      <circle cx={last.x} cy={last.y} r="4.5" fill={color} filter={`url(#glow-${id})`} />
      <circle cx={last.x} cy={last.y} r="2" fill="#fff" opacity="0.9" />
    </svg>
  );
}

/* ── Inline sparkline (for metric cards) ── */
export function Sparkline({ data, color, width = 90, height = 28 }: { data: number[]; color: string; width?: number; height?: number }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * width,
    y: 3 + (1 - (v - min) / range) * (height - 6),
  }));
  const line = smoothPath(pts);
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ overflow: 'visible' }}>
      <path d={line} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />
      <circle cx={last.x} cy={last.y} r="2.4" fill={color} />
    </svg>
  );
}

/* ── Radial gauge / progress ring with glow ── */
export function RadialGauge({ value, max = 100, color, size = 140, label, sub }: { value: number; max?: number; color: string; size?: number; label?: string; sub?: string }) {
  const id = useId().replace(/:/g, '');
  const r = size / 2 - 14;
  const c = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);
  const offset = c * (1 - pct);
  const center = size / 2;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id={`gauge-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.6" />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
          <filter id={`gg-${id}`}><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <circle cx={center} cy={center} r={r} fill="none" stroke="oklch(0.4 0.04 285 / 0.3)" strokeWidth="9" />
        <circle
          cx={center} cy={center} r={r} fill="none"
          stroke={`url(#gauge-${id})`} strokeWidth="9" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={offset}
          filter={`url(#gg-${id})`}
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.22,1,0.36,1)' }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: size * 0.26, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{label ?? value}</div>
        {sub && <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 4 }}>{sub}</div>}
      </div>
    </div>
  );
}

/* ── Donut with center label (hook distribution) ── */
export function Donut({ segments, size = 140, centerLabel, centerSub }: { segments: { value: number; color: string; label: string }[]; size?: number; centerLabel?: string; centerSub?: string }) {
  const r = size / 2 - 12;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  const center = size / 2;
  let acc = 0;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {segments.map((s, i) => {
          const frac = s.value / total;
          const dash = c * frac;
          const gap = c - dash;
          const offset = -acc * c;
          acc += frac;
          return (
            <circle
              key={i} cx={center} cy={center} r={r} fill="none"
              stroke={s.color} strokeWidth="11"
              strokeDasharray={`${dash - 2} ${gap + 2}`} strokeDashoffset={offset}
              style={{ filter: `drop-shadow(0 0 4px ${s.color}66)`, transition: 'stroke-dasharray 0.8s ease' }}
            />
          );
        })}
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        {centerLabel && <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{centerLabel}</div>}
        {centerSub && <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 3 }}>{centerSub}</div>}
      </div>
    </div>
  );
}

/* ── Vertical bar trend (per-post views) ── */
export function BarTrend({ data, color, height = 90 }: { data: { value: number; label: string }[]; color: string; height?: number }) {
  const max = Math.max(...data.map((d) => d.value)) || 1;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height }}>
      {data.map((d, i) => {
        const h = (d.value / max) * (height - 18);
        return (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
            <div
              title={`${d.label}: ${d.value.toLocaleString()}`}
              style={{
                width: '100%', height: h, minHeight: 4, borderRadius: 5,
                background: `linear-gradient(180deg, ${color}, ${color}55)`,
                boxShadow: `0 0 10px ${color}40`,
                transition: 'height 0.6s cubic-bezier(0.22,1,0.36,1)',
              }}
            />
            <div style={{ fontSize: 8.5, color: 'var(--text-faint)' }}>{d.label}</div>
          </div>
        );
      })}
    </div>
  );
}
