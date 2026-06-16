'use client';
import { useState } from 'react';
import { DM_ITEMS } from '@/lib/mockData';
import type { DMItem } from '@/lib/types';

const INTENT_COLORS: Record<DMItem['intent'], string> = {
  'hot-lead': '#34d399',
  question: '#60a5fa',
  collab: '#a78bfa',
  spam: '#404065',
};

const INTENT_LABELS: Record<DMItem['intent'], string> = {
  'hot-lead': '🔥 Hot Lead',
  question: '❓ Question',
  collab: '🤝 Collab',
  spam: '🚫 Spam',
};

export default function DMPanel() {
  const [dms, setDms] = useState<DMItem[]>(DM_ITEMS);
  const [editing, setEditing] = useState<Record<string, string>>({});

  const approve = (id: string) => {
    setDms((prev) => prev.map((d) => d.id === id ? { ...d, status: 'approved' } : d));
  };

  const dismiss = (id: string) => {
    setDms((prev) => prev.map((d) => d.id === id ? { ...d, status: 'dismissed' } : d));
  };

  const send = (id: string) => {
    setDms((prev) => prev.map((d) => d.id === id ? { ...d, status: 'sent' } : d));
  };

  const pending = dms.filter((d) => d.status === 'pending');
  const approved = dms.filter((d) => d.status === 'approved');

  return (
    <div className="glass" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
        <span style={{ fontSize: '18px' }}>💬</span>
        <span style={{ fontSize: '14px', fontWeight: 700 }}>DM Manager</span>
        <div className="chip chip-blue" style={{ marginLeft: 'auto' }}>{pending.length} pending</div>
      </div>

      <div
        style={{
          background: 'rgba(96,165,250,0.06)',
          border: '1px solid rgba(96,165,250,0.15)',
          borderRadius: '8px',
          padding: '10px 14px',
          marginBottom: '16px',
          fontSize: '11px',
          color: 'var(--text-secondary)',
        }}
      >
        ⚠️ <strong style={{ color: 'var(--text-primary)' }}>You're in the driver's seat.</strong> Nothing sends until you approve it.
      </div>

      {pending.map((dm) => (
        <div
          key={dm.id}
          style={{
            background: 'var(--bg-card)',
            border: `1px solid ${INTENT_COLORS[dm.intent]}30`,
            borderRadius: '10px',
            padding: '14px',
            marginBottom: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>{dm.from}</span>
            <span
              className="chip"
              style={{
                background: `${INTENT_COLORS[dm.intent]}15`,
                color: INTENT_COLORS[dm.intent],
                border: `1px solid ${INTENT_COLORS[dm.intent]}25`,
              }}
            >
              {INTENT_LABELS[dm.intent]}
            </span>
            <span style={{ marginLeft: 'auto', fontSize: '10px', color: 'var(--text-muted)' }}>{dm.receivedAt}</span>
          </div>

          <div
            style={{
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '6px',
              padding: '8px 12px',
              marginBottom: '10px',
              fontSize: '12px',
              color: 'var(--text-secondary)',
              fontStyle: 'italic',
            }}
          >
            "{dm.message}"
          </div>

          <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '6px', letterSpacing: '0.08em' }}>
            DRAFT REPLY
          </div>
          <textarea
            value={editing[dm.id] ?? dm.draftReply}
            onChange={(e) => setEditing((prev) => ({ ...prev, [dm.id]: e.target.value }))}
            style={{
              width: '100%',
              background: 'var(--bg-panel)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '10px 12px',
              color: 'var(--text-primary)',
              fontSize: '12px',
              lineHeight: 1.6,
              outline: 'none',
              resize: 'vertical',
              minHeight: '80px',
            }}
          />

          <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
            <button onClick={() => approve(dm.id)} className="btn-primary" style={{ flex: 1, background: 'linear-gradient(135deg, #34d399, #059669)' }}>
              ✅ Approve
            </button>
            <button onClick={() => dismiss(dm.id)} className="btn-ghost" style={{ flex: 1 }}>
              Dismiss
            </button>
          </div>
        </div>
      ))}

      {approved.length > 0 && (
        <div>
          <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '8px', letterSpacing: '0.08em' }}>APPROVED — READY TO SEND</div>
          {approved.map((dm) => (
            <div
              key={dm.id}
              style={{
                background: 'rgba(52,211,153,0.06)',
                border: '1px solid rgba(52,211,153,0.2)',
                borderRadius: '10px',
                padding: '12px 14px',
                marginBottom: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <span style={{ fontSize: '13px', flex: 1 }}>{dm.from}</span>
              <button onClick={() => send(dm.id)} className="btn-primary" style={{ background: 'linear-gradient(135deg, #34d399, #059669)', fontSize: '11px', padding: '6px 12px' }}>
                Send Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
