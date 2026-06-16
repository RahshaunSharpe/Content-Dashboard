'use client';
import { useState } from 'react';
import { useInstagram } from '@/lib/useInstagram';
import ConnectInstagram from './ConnectInstagram';

interface Platform {
  id: string;
  name: string;
  color: string;
  icon: string;
  connected: boolean;
}

// Live platforms (Ayrshare posting + Phyllo analytics both support these)
const PLATFORMS: { id: string; name: string; icon: string; color: string }[] = [
  { id: 'instagram', name: 'Instagram', icon: '📸', color: '#e1306c' },
  { id: 'tiktok', name: 'TikTok', icon: '🎵', color: '#ff3b5c' },
];
const COMING_SOON: { id: string; name: string; icon: string }[] = [
  { id: 'youtube', name: 'YouTube', icon: '▶️' },
];

export default function ConnectSocial() {
  const ig = useInstagram();
  const [showIGModal, setShowIGModal] = useState(false);
  const isPlatformConnected = (id: string) =>
    (id === 'instagram' && ig.connected) || ig.activePlatforms.includes(id);

  const chip = (key: string, icon: string, name: string, color: string, isConnected: boolean, onClick: () => void, sub?: string) => (
    <button
      key={key}
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 7,
        padding: '7px 14px', borderRadius: 999,
        background: isConnected ? `${color}22` : 'oklch(0.26 0.04 284 / 0.4)',
        border: `1px solid ${isConnected ? color + '66' : 'var(--border)'}`,
        color: isConnected ? color : 'var(--text-secondary)',
        fontSize: 12, cursor: 'pointer', transition: 'all 0.25s cubic-bezier(0.22,1,0.36,1)',
        fontWeight: isConnected ? 650 : 500,
        boxShadow: isConnected ? `0 0 16px ${color}33` : 'none',
      }}
    >
      <span>{icon}</span>
      {sub || name}
      {isConnected && <span className="status-dot status-active" style={{ width: 6, height: 6, background: color, boxShadow: `0 0 8px ${color}` }} />}
    </button>
  );

  return (
    <>
      <div className="glass" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', flexShrink: 0, fontWeight: 600 }}>
          Connected Accounts
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1, alignItems: 'center' }}>
          {PLATFORMS.map((p) => {
            const isConn = isPlatformConnected(p.id);
            const sub = p.id === 'instagram' && ig.connected && ig.profile ? `@${ig.profile.username}` : p.name;
            return chip(p.id, p.icon, p.name, p.color, isConn, () => setShowIGModal(true), sub);
          })}
          {COMING_SOON.map((p) => (
            <span
              key={p.id}
              title="Coming soon"
              style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', borderRadius: 999,
                border: '1px dashed var(--border)', color: 'var(--text-faint)', fontSize: 11.5,
                opacity: 0.55, cursor: 'default',
              }}
            >
              <span style={{ filter: 'grayscale(1)' }}>{p.icon}</span>{p.name}
              <span style={{ fontSize: 9, letterSpacing: '0.06em' }}>SOON</span>
            </span>
          ))}
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-secondary)', flexShrink: 0 }}>
          {(() => { const n = PLATFORMS.filter((p) => isPlatformConnected(p.id)).length; return n > 0 ? `${n} connected` : 'Connect an account'; })()}
        </div>
      </div>

      {showIGModal && <ConnectInstagram onClose={() => setShowIGModal(false)} />}
    </>
  );
}
