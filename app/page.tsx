'use client';
import { useState } from 'react';
import { AGENTS } from '@/lib/mockData';
import type { Agent } from '@/lib/types';
import AgentChat from '@/components/AgentChat';
import ScoutPanel from '@/components/ScoutPanel';
import StatsPanel from '@/components/StatsPanel';
import TelegramFeed from '@/components/TelegramFeed';
import DMPanel from '@/components/DMPanel';
import ConnectSocial from '@/components/ConnectSocial';
import Overview from '@/components/Overview';

type Tab = 'overview' | 'scout' | 'stats' | 'dms' | 'planner' | 'telegram';

export default function Dashboard() {
  const [activeAgent, setActiveAgent] = useState<Agent | null>(null);
  const [tab, setTab] = useState<Tab>('overview');

  const tabs: { id: Tab; label: string; emoji: string }[] = [
    { id: 'overview', label: 'Overview', emoji: '🏠' },
    { id: 'scout', label: 'Scout', emoji: '🔭' },
    { id: 'stats', label: 'Analytics', emoji: '📊' },
    { id: 'dms', label: 'DMs', emoji: '💬' },
    { id: 'planner', label: 'Planner', emoji: '📅' },
    { id: 'telegram', label: 'Telegram', emoji: '✈️' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>

      {/* Top nav */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          background: 'oklch(0.17 0.035 280 / 0.72)',
          backdropFilter: 'blur(24px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
          borderBottom: '1px solid var(--border)',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          height: '60px',
          gap: '32px',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '11px', flexShrink: 0 }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, oklch(0.62 0.22 298), oklch(0.60 0.24 350))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '17px',
              boxShadow: '0 0 20px oklch(0.6 0.22 320 / 0.45)',
            }}
          >
            ⚡
          </div>
          <span className="grad-purple-pink" style={{ fontSize: '15px', fontWeight: 800 }}>
            Content Team HQ
          </span>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '2px', flex: 1 }}>
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  position: 'relative',
                  padding: '8px 15px',
                  borderRadius: '9px',
                  border: '1px solid ' + (active ? 'oklch(0.74 0.18 298 / 0.4)' : 'transparent'),
                  fontSize: '12.5px',
                  fontWeight: active ? 650 : 500,
                  cursor: 'pointer',
                  background: active ? 'oklch(0.74 0.18 298 / 0.14)' : 'transparent',
                  color: active ? 'var(--purple)' : 'var(--text-muted)',
                  boxShadow: active ? '0 0 18px oklch(0.74 0.18 298 / 0.18)' : 'none',
                  transition: 'all 0.2s cubic-bezier(0.22,1,0.36,1)',
                }}
              >
                {t.emoji} {t.label}
              </button>
            );
          })}
        </div>

        {/* Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexShrink: 0, padding: '6px 12px', borderRadius: 999, background: 'oklch(0.80 0.17 165 / 0.1)', border: '1px solid oklch(0.80 0.17 165 / 0.25)' }}>
          <div className="status-dot status-active pulse" />
          <span style={{ fontSize: '11px', color: 'var(--green)', fontWeight: 600 }}>5 agents online</span>
        </div>
      </nav>

      <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>

        {/* Connect banner */}
        <div style={{ marginBottom: '20px' }}>
          <ConnectSocial />
        </div>

        {/* Overview */}
        {tab === 'overview' && <Overview setTab={setTab} setActiveAgent={setActiveAgent} />}

        {tab === 'scout' && <ScoutPanel />}
        {tab === 'stats' && <StatsPanel />}
        {tab === 'dms' && <DMPanel />}
        {tab === 'telegram' && <TelegramFeed />}

        {tab === 'planner' && (
          <div className="glass" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <span style={{ fontSize: '20px' }}>📅</span>
              <span style={{ fontSize: '16px', fontWeight: 700 }}>Daily Planner</span>
              <button
                className="btn-primary"
                style={{ marginLeft: 'auto' }}
                onClick={() => setActiveAgent(AGENTS.find((a) => a.id === 'planner')!)}
              >
                Chat with Planner →
              </button>
            </div>
            {[{ date: 'Today', status: 'approved', time: '6:30 PM', hook: "Here's what nobody tells you about growing on Instagram in 2025...", idea: "Debunk the 'post every day' myth.", script: "Hook: 'Here's what nobody tells you...'\n\n[0-3s] Face to camera, direct eye contact\n[3-10s] State the problem — creators post daily but see zero growth\n[10-25s] The real reason: hooks beat volume every time. Show your own stat.\n[25-40s] Your 3-step framework: Hook → Value → CTA\n[40-50s] Proof — show your real numbers\n[50-60s] CTA: 'Save this and try it today'" }, { date: 'Tomorrow', status: 'draft', time: '7:00 PM', hook: "I analyzed 100 viral reels — here's the pattern they all share...", idea: 'Pattern analysis: break down what all viral content in your niche has in common.', script: 'Draft pending — ask Planner to generate' }].map((plan) => (
              <div
                key={plan.date}
                style={{
                  background: 'var(--bg-card)',
                  border: `1px solid ${plan.status === 'approved' ? 'rgba(52,211,153,0.2)' : 'var(--border)'}`,
                  borderRadius: '12px',
                  padding: '20px',
                  marginBottom: '14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 700 }}>{plan.date}</span>
                  <div className={`chip ${plan.status === 'approved' ? 'chip-green' : 'chip-amber'}`}>
                    {plan.status}
                  </div>
                  <span style={{ marginLeft: 'auto', fontSize: '13px', color: '#fbbf24', fontWeight: 600 }}>
                    🕐 {plan.time}
                  </span>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '4px' }}>HOOK</div>
                  <div style={{ fontSize: '13px', color: '#a78bfa', fontStyle: 'italic' }}>"{plan.hook}"</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '4px' }}>IDEA</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{plan.idea}</div>
                </div>
                <div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '4px' }}>SCRIPT</div>
                  <pre style={{ fontSize: '12px', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', lineHeight: 1.7, fontFamily: 'inherit' }}>
                    {plan.script}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Agent Chat Modal */}
      {activeAgent && <AgentChat agent={activeAgent} onClose={() => setActiveAgent(null)} />}
    </div>
  );
}
