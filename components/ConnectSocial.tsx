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

export default function ConnectSocial() {
  const ig = useInstagram();
  const [showIGModal, setShowIGModal] = useState(false);
  const [others, setOthers] = useState<Platform[]>([
    { id: 'tiktok', name: 'TikTok', color: '#ff0050', icon: '🎵', connected: false },
    { id: 'twitter', name: 'Twitter / X', color: '#1da1f2', icon: '🐦', connected: false },
    { id: 'youtube', name: 'YouTube', color: '#ff0000', icon: '▶️', connected: false },
    { id: 'linkedin', name: 'LinkedIn', color: '#0077b5', icon: '💼', connected: false },
  ]);

  const toggleOther = (id: string) => {
    setOthers((prev) => prev.map((p) => (p.id === id ? { ...p, connected: !p.connected } : p)));
  };

  const connectedCount = (ig.connected ? 1 : 0) + others.filter((p) => p.connected).length;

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
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1 }}>
          {chip(
            'instagram', '📸', 'Instagram', '#e1306c',
            ig.connected, () => setShowIGModal(true),
            ig.connected && ig.profile ? `@${ig.profile.username}` : 'Instagram'
          )}
          {others.map((p) => chip(p.id, p.icon, p.name, p.color, p.connected, () => toggleOther(p.id)))}
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-secondary)', flexShrink: 0 }}>
          {connectedCount}/{others.length + 1} connected
        </div>
      </div>

      {showIGModal && <ConnectInstagram onClose={() => setShowIGModal(false)} />}
    </>
  );
}
