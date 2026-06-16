'use client';
import {
  INSTAGRAM_STATS, COMPETITORS, VIDEO_PERFORMANCE,
  FOLLOWER_HISTORY, ENGAGEMENT_HISTORY, REACH_HISTORY, HOOK_DISTRIBUTION,
} from '@/lib/mockData';
import { useInstagram } from '@/lib/useInstagram';
import { AreaChart, Sparkline, RadialGauge, Donut, BarTrend } from './Charts';

/* Bento card shell */
function Card({ children, span = 4, glow, style }: { children: React.ReactNode; span?: number; glow?: string; style?: React.CSSProperties }) {
  return (
    <div
      className="glass"
      style={{
        gridColumn: `span ${span}`,
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        ...(glow ? { boxShadow: `0 4px 16px oklch(0.08 0.03 280 / 0.45), inset 0 1px 0 oklch(0.95 0.02 285 / 0.08), 0 0 40px ${glow}22` } : {}),
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function CardTitle({ icon, title, right }: { icon: string; title: string; right?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
      <span style={{ fontSize: 15 }}>{icon}</span>
      <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>{title}</span>
      {right && <div style={{ marginLeft: 'auto' }}>{right}</div>}
    </div>
  );
}

export default function StatsPanel() {
  const ig = useInstagram();
  const s = INSTAGRAM_STATS;
  // Three states: real analytics (paid+connected) / locked (connected, free) / demo (not connected)
  const analyticsLive = ig.connected && ig.analyticsAvailable && ig.followers != null;
  const locked = ig.connected && !ig.analyticsAvailable;
  const liveFollowers = ig.followers ?? null;
  const sorted = [...COMPETITORS].sort((a, b) => b.score - a.score);
  const maxScore = Math.max(...COMPETITORS.map((c) => c.score));

  const videoBars = [...VIDEO_PERFORMANCE]
    .sort((a, b) => new Date(a.postedAt).getTime() - new Date(b.postedAt).getTime())
    .slice(-7)
    .map((v) => ({ value: v.views, label: v.hookType.slice(0, 4) }));

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: 16,
        alignItems: 'stretch',
      }}
    >
      {/* ── Upgrade lock banner (connected on free plan) ── */}
      {locked && (
        <div
          style={{
            gridColumn: 'span 12',
            display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap',
            background: 'oklch(0.84 0.16 88 / 0.1)', border: '1px solid oklch(0.84 0.16 88 / 0.3)',
            borderRadius: 14, padding: '14px 18px',
          }}
        >
          <span style={{ fontSize: 22 }}>🔒</span>
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--amber)' }}>Live analytics are locked</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              You're connected as <strong style={{ color: 'var(--text-primary)' }}>@{ig.profile?.username}</strong> and can publish. Real follower & reach numbers unlock with an Ayrshare paid plan, or free via your own Meta app. Showing sample data below.
            </div>
          </div>
          <a href="https://www.ayrshare.com/pricing/" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}>
            Unlock live analytics →
          </a>
        </div>
      )}

      {/* ── HERO: Follower growth ── */}
      <Card span={7} glow="#a78bfa">
        <CardTitle
          icon="📈"
          title="Follower Growth"
          right={
            <span className={`chip ${analyticsLive ? 'chip-green' : locked ? 'chip-amber' : 'chip-amber'}`}>
              {analyticsLive ? '● Live' : locked ? '🔒 Sample' : '30-day demo'}
            </span>
          }
        />
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 4 }}>
          <div style={{ fontSize: 40, fontWeight: 850, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1 }}>
            {(analyticsLive ? liveFollowers! : s.followers).toLocaleString()}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ color: 'var(--green)', fontSize: 14, fontWeight: 700 }}>▲ {s.followersChange.toLocaleString()}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>this month</span>
          </div>
        </div>
        <div style={{ marginTop: 'auto' }}>
          <AreaChart data={FOLLOWER_HISTORY} color="oklch(0.74 0.18 298)" height={140} />
        </div>
      </Card>

      {/* ── Performance score ── */}
      <Card span={5} glow="#34d399" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <CardTitle icon="⚡" title="Performance Score" />
        <RadialGauge value={s.engagementRate * 12} max={100} color="oklch(0.80 0.17 165)" size={150} label="77" sub="strong" />
        <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', textAlign: 'center', marginTop: 14, lineHeight: 1.5, maxWidth: 220 }}>
          Outperforming <strong style={{ color: 'var(--green)' }}>68%</strong> of creators your size. Hooks are your edge.
        </div>
      </Card>

      {/* ── Engagement rate w/ sparkline ── */}
      <Card span={4}>
        <CardTitle icon="💜" title="Engagement Rate" />
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 'auto' }}>
          <div>
            <div style={{ fontSize: 30, fontWeight: 800, color: 'var(--pink)', lineHeight: 1 }}>{s.engagementRate}%</div>
            <div style={{ fontSize: 11, color: 'var(--green)', marginTop: 4 }}>▲ 1.6 vs last mo</div>
          </div>
          <Sparkline data={ENGAGEMENT_HISTORY} color="oklch(0.73 0.20 352)" width={110} height={40} />
        </div>
      </Card>

      {/* ── Avg reach w/ sparkline ── */}
      <Card span={4}>
        <CardTitle icon="🛰️" title="Avg Reach / Post" />
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 'auto' }}>
          <div>
            <div style={{ fontSize: 30, fontWeight: 800, color: 'var(--blue)', lineHeight: 1 }}>{(s.avgReach / 1000).toFixed(1)}K</div>
            <div style={{ fontSize: 11, color: 'var(--green)', marginTop: 4 }}>▲ 12% vs last mo</div>
          </div>
          <Sparkline data={REACH_HISTORY} color="oklch(0.75 0.16 250)" width={110} height={40} />
        </div>
      </Card>

      {/* ── Hook mix donut ── */}
      <Card span={4}>
        <CardTitle icon="🪝" title="Hook Mix" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 'auto' }}>
          <Donut segments={HOOK_DISTRIBUTION} size={104} centerLabel="38%" centerSub="contrast" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
            {HOOK_DISTRIBUTION.map((h) => (
              <div key={h.label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: h.color, boxShadow: `0 0 6px ${h.color}` }} />
                <span style={{ fontSize: 11, color: 'var(--text-secondary)', flex: 1 }}>{h.label}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{h.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* ── Competitor ranking race ── */}
      <Card span={7} glow="#f472b6">
        <CardTitle
          icon="⚔️"
          title="Competitor Standing"
          right={<span style={{ fontSize: 10, color: 'var(--text-muted)' }}>engagement × reach × quality</span>}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginTop: 4 }}>
          {sorted.map((c, i) => {
            const you = c.handle.includes('your_account');
            return (
              <div key={c.handle} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', width: 16 }}>{i + 1}</div>
                <div
                  style={{
                    width: 30, height: 30, borderRadius: 9, flexShrink: 0,
                    background: `${c.color}22`, border: `1px solid ${c.color}55`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 800, color: c.color,
                    boxShadow: you ? `0 0 14px ${c.color}55` : 'none',
                  }}
                >
                  {c.handle.replace('@', '')[0].toUpperCase()}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: you ? 700 : 500, color: you ? c.color : 'var(--text-secondary)' }}>
                      {c.handle}{you && ' · You'}
                    </span>
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: c.color }}>{c.score}</span>
                  </div>
                  <div style={{ height: 7, background: 'oklch(0.4 0.04 285 / 0.3)', borderRadius: 4, overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${(c.score / maxScore) * 100}%`, height: '100%', borderRadius: 4,
                        background: `linear-gradient(90deg, ${c.color}88, ${c.color})`,
                        boxShadow: `0 0 10px ${c.color}66`,
                        transition: 'width 0.8s cubic-bezier(0.22,1,0.36,1)',
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* ── Top video performance ── */}
      <Card span={5} glow="#fbbf24">
        <CardTitle icon="🎬" title="Recent Posts — Views" right={<span className="chip chip-amber">7 posts</span>} />
        <div style={{ marginTop: 'auto', marginBottom: 14 }}>
          <BarTrend data={videoBars} color="oklch(0.84 0.16 88)" height={110} />
        </div>
        <div
          style={{
            background: 'oklch(0.84 0.16 88 / 0.1)', border: '1px solid oklch(0.84 0.16 88 / 0.25)',
            borderRadius: 10, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10,
          }}
        >
          <span style={{ fontSize: 18 }}>🏆</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11.5, color: 'var(--text-primary)', fontWeight: 600 }}>Top: "How I gained 1K in a week"</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>210K views · Result-first hook · 10.7% ER</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
