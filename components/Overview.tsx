'use client';
import { AGENTS, INSTAGRAM_STATS, FOLLOWER_HISTORY } from '@/lib/mockData';
import type { Agent } from '@/lib/types';
import HologramHead from './HologramHead';
import AgentCard from './AgentCard';
import { Sparkline } from './Charts';
import { useInstagram } from '@/lib/useInstagram';

interface Props {
  setTab: (t: 'overview' | 'scout' | 'stats' | 'dms' | 'planner' | 'telegram') => void;
  setActiveAgent: (a: Agent) => void;
}

const ACTIVITY = [
  { agent: 'Scout', color: '#a78bfa', emoji: '🔭', text: 'Extracted hook from a 2.1M-view reel by @rival_creator', time: '2m' },
  { agent: 'Analyst', color: '#fbbf24', emoji: '📊', text: 'Your last reel hit 124K — 3× your average reach', time: '5m' },
  { agent: 'Hooks', color: '#f472b6', emoji: '✍️', text: 'Drafted 3 hook variations for today\'s post', time: '8m' },
  { agent: 'DM Manager', color: '#60a5fa', emoji: '💬', text: 'Flagged 3 warm leads — replies ready for review', time: '12m' },
  { agent: 'Planner', color: '#34d399', emoji: '📅', text: 'Locked today\'s posting window at 6:30 PM', time: '1h' },
];

export default function Overview({ setTab, setActiveAgent }: Props) {
  const ig = useInstagram();
  const s = INSTAGRAM_STATS;
  const followers = ig.connected && ig.profile?.media_count != null ? ig.profile.media_count : s.followers;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>

      {/* ── Welcome hero ── */}
      <div
        style={{
          gridColumn: 'span 12',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 20,
          padding: '30px 34px',
          background: 'linear-gradient(120deg, oklch(0.30 0.09 298 / 0.6), oklch(0.26 0.07 330 / 0.5) 55%, oklch(0.24 0.05 282 / 0.5))',
          border: '1px solid oklch(0.55 0.12 300 / 0.3)',
          boxShadow: '0 8px 40px oklch(0.4 0.15 310 / 0.18), inset 0 1px 0 oklch(0.95 0.02 285 / 0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ position: 'absolute', top: -60, right: 120, width: 280, height: 280, background: 'radial-gradient(circle, oklch(0.6 0.2 320 / 0.25), transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ flex: 1, minWidth: 280, position: 'relative' }}>
          <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'oklch(0.82 0.1 320)', fontWeight: 700, marginBottom: 10 }}>
            Tuesday · Content Team online
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 850, letterSpacing: '-0.03em', color: 'var(--text-primary)', marginBottom: 10, lineHeight: 1.05 }}>
            Good morning, Creator
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 540 }}>
            Scout pulled a <strong style={{ color: 'var(--purple)' }}>2.1M-view</strong> hook overnight, the Analyst confirmed your
            best window is <strong style={{ color: 'var(--amber)' }}>6:30 PM</strong>, and 3 warm leads are waiting in your DMs.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
            <button onClick={() => setTab('scout')} className="btn-primary">🔭 See Scout's find</button>
            <button onClick={() => setTab('dms')} className="btn-ghost">💬 Review 3 leads</button>
            <button onClick={() => setTab('stats')} className="btn-ghost">📊 Full analytics</button>
          </div>
        </div>
        {/* Floating heads */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', position: 'relative' }}>
          {AGENTS.map((agent, i) => (
            <div
              key={agent.id}
              onClick={() => setActiveAgent(agent)}
              title={`Chat with ${agent.name}`}
              className="float"
              style={{ cursor: 'pointer', animationDelay: `${i * 0.5}s` }}
            >
              <HologramHead agentId={agent.id} color={agent.color} size={58} animated={false} />
            </div>
          ))}
        </div>
      </div>

      {/* ── Today's brief ── */}
      <div className="glass" style={{ gridColumn: 'span 5', padding: 20, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <span>📅</span>
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>Today's Content Brief</span>
          <span className="chip chip-green" style={{ marginLeft: 'auto' }}>Approved</span>
        </div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
          <div style={{ flex: 1, background: 'oklch(0.80 0.17 165 / 0.1)', border: '1px solid oklch(0.80 0.17 165 / 0.25)', borderRadius: 10, padding: '10px 12px' }}>
            <div style={{ fontSize: 9.5, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>Post Window</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--green)' }}>6:30 PM</div>
          </div>
          <div style={{ flex: 1, background: 'oklch(0.74 0.18 298 / 0.1)', border: '1px solid oklch(0.74 0.18 298 / 0.25)', borderRadius: 10, padding: '10px 12px' }}>
            <div style={{ fontSize: 9.5, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>Hook Type</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--purple)' }}>Contrast</div>
          </div>
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 5 }}>Hook</div>
        <div style={{ fontSize: 13, color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: 1.5, marginBottom: 'auto' }}>
          "Here's what nobody tells you about growing on Instagram in 2025..."
        </div>
        <button onClick={() => setTab('planner')} className="btn-primary" style={{ width: '100%', marginTop: 16 }}>
          Open full script →
        </button>
      </div>

      {/* ── Live activity feed ── */}
      <div className="glass" style={{ gridColumn: 'span 4', padding: 20, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <span className="status-dot status-active pulse" />
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>Live Activity</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          {ACTIVITY.map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div style={{ width: 26, height: 26, borderRadius: 8, flexShrink: 0, background: `${a.color}22`, border: `1px solid ${a.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>
                {a.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong style={{ color: a.color }}>{a.agent}</strong> {a.text}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-faint)', marginTop: 2 }}>{a.time} ago</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Pulse stat ── */}
      <div className="glass" style={{ gridColumn: 'span 3', padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span>📈</span>
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>Pulse</span>
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 850, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1 }}>
            {s.followers.toLocaleString()}
          </div>
          <div style={{ fontSize: 11, color: 'var(--green)', marginTop: 4 }}>▲ {s.followersChange.toLocaleString()} / mo</div>
        </div>
        <div style={{ marginTop: 12 }}>
          <Sparkline data={FOLLOWER_HISTORY} color="oklch(0.74 0.18 298)" width={180} height={36} />
        </div>
        <button onClick={() => setTab('stats')} className="btn-ghost" style={{ width: '100%', marginTop: 12 }}>Details</button>
      </div>

      {/* ── Agent team ── */}
      <div style={{ gridColumn: 'span 12', marginTop: 4 }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14, fontWeight: 600 }}>
          Your Agent Team · tap any to put them to work
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 }}>
          {AGENTS.map((agent) => (
            <AgentCard key={agent.id} agent={agent} onActivate={setActiveAgent} />
          ))}
        </div>
      </div>
    </div>
  );
}
