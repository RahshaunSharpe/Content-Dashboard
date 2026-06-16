'use client';
import { Agent } from '@/lib/types';
import { useState } from 'react';
import HologramHead from './HologramHead';

interface Props {
  agent: Agent;
  onActivate: (agent: Agent) => void;
}

export default function AgentCard({ agent, onActivate }: Props) {
  const [hovered, setHovered] = useState(false);

  const glowClass = {
    purple: 'border-glow-purple',
    pink: 'border-glow-pink',
    green: 'border-glow-green',
    amber: 'border-glow-amber',
    blue: 'border-glow-blue',
  }[agent.colorClass] ?? '';

  const statusLabel = {
    active: 'ACTIVE',
    working: 'WORKING',
    idle: 'IDLE',
  }[agent.status];

  const statusDot = {
    active: 'status-active',
    working: 'status-working',
    idle: 'status-idle',
  }[agent.status];

  return (
    <div
      className={`glass ${hovered ? glowClass : ''} cursor-pointer transition-all duration-300`}
      style={{ padding: '18px', position: 'relative', overflow: 'hidden' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onActivate(agent)}
    >
      {/* Background glow orb */}
      <div
        style={{
          position: 'absolute',
          top: '-20px',
          right: '-20px',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: agent.color,
          opacity: hovered ? 0.12 : 0.05,
          filter: 'blur(20px)',
          transition: 'opacity 0.3s',
        }}
      />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
        <HologramHead agentId={agent.id} color={agent.color} size={52} animated={agent.status === 'active'} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '2px' }}>
            {agent.name}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div className={`status-dot ${statusDot} ${agent.status === 'active' ? 'pulse' : ''}`} />
            <span style={{ fontSize: '9px', letterSpacing: '0.12em', color: agent.color, fontWeight: 600 }}>
              {statusLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '12px' }}>
        {agent.description}
      </p>

      {/* Last action */}
      {agent.lastAction && (
        <div
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '8px 10px',
            marginBottom: '12px',
          }}
        >
          <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '2px' }}>LAST ACTION</div>
          <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{agent.lastAction}</div>
          <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>{agent.lastActionTime}</div>
        </div>
      )}

      {/* Activate button */}
      <button
        className="btn-primary"
        style={{ width: '100%', background: `linear-gradient(135deg, ${agent.color}aa, ${agent.color})` }}
        onClick={(e) => { e.stopPropagation(); onActivate(agent); }}
      >
        Chat with {agent.name} →
      </button>
    </div>
  );
}
