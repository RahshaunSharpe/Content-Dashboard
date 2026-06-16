'use client';
import { TELEGRAM_MESSAGES } from '@/lib/mockData';
import { useState } from 'react';

export default function TelegramFeed() {
  const [connected, setConnected] = useState(false);
  const [botToken, setBotToken] = useState('');
  const [chatId, setChatId] = useState('');

  const testMessage = async () => {
    const res = await fetch('/api/telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chatId,
        message: '🤖 *Content Team HQ connected!*\n\nYour agents are online. You\'ll receive daily reports and alerts here.',
        buttons: [{ label: '📊 Daily Report', data: 'daily_report' }, { label: '🔭 Scout Now', data: 'scout' }],
      }),
    });
    const data = await res.json();
    if (data.ok) setConnected(true);
    else alert('Failed: ' + JSON.stringify(data));
  };

  return (
    <div className="glass" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
        <span style={{ fontSize: '20px' }}>✈️</span>
        <span style={{ fontSize: '14px', fontWeight: 700 }}>Telegram Command Center</span>
        <div className={`chip ${connected ? 'chip-green' : 'chip-amber'}`} style={{ marginLeft: 'auto' }}>
          {connected ? '● Connected' : '○ Setup'}
        </div>
      </div>

      {!connected && (
        <div
          style={{
            background: 'rgba(251,191,36,0.06)',
            border: '1px solid rgba(251,191,36,0.2)',
            borderRadius: '10px',
            padding: '16px',
            marginBottom: '16px',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: 600, color: '#fbbf24', marginBottom: '8px' }}>
            🤖 Connect your Telegram bot
          </div>
          <ol style={{ fontSize: '11px', color: 'var(--text-secondary)', paddingLeft: '16px', lineHeight: '2', marginBottom: '12px' }}>
            <li>Open Telegram → search <strong style={{ color: 'var(--text-primary)' }}>@BotFather</strong></li>
            <li>Send <code style={{ color: '#a78bfa' }}>/newbot</code></li>
            <li>Name it: <strong style={{ color: 'var(--text-primary)' }}>My Content Team</strong></li>
            <li>Copy the token BotFather gives you</li>
            <li>Message your new bot once (so it knows your chat ID)</li>
            <li>Paste token + your Telegram username below</li>
          </ol>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <input
              value={botToken}
              onChange={(e) => setBotToken(e.target.value)}
              placeholder="Bot token from BotFather..."
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '9px 12px',
                color: 'var(--text-primary)',
                fontSize: '12px',
                outline: 'none',
              }}
            />
            <input
              value={chatId}
              onChange={(e) => setChatId(e.target.value)}
              placeholder="Your Telegram chat ID or @username..."
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '9px 12px',
                color: 'var(--text-primary)',
                fontSize: '12px',
                outline: 'none',
              }}
            />
            <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
              💡 After connecting, add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID to your .env.local
            </div>
            <button onClick={testMessage} className="btn-primary">
              Test Connection →
            </button>
          </div>
        </div>
      )}

      {/* Feed preview */}
      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '10px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        Agent Reports Preview
      </div>
      {TELEGRAM_MESSAGES.map((msg) => (
        <div
          key={msg.id}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            padding: '12px',
            marginBottom: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <div
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                background: `${msg.agentColor}18`,
                border: `1px solid ${msg.agentColor}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '13px',
                flexShrink: 0,
              }}
            >
              {msg.agentEmoji}
            </div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: msg.agentColor }}>{msg.agent}</span>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginLeft: 'auto' }}>{msg.timestamp}</span>
          </div>
          <div
            style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '8px' }}
            dangerouslySetInnerHTML={{
              __html: msg.message.replace(/\*\*(.*?)\*\*/g, `<strong style="color:var(--text-primary)">$1</strong>`),
            }}
          />
          {msg.action && (
            <button
              style={{
                background: `${msg.agentColor}15`,
                border: `1px solid ${msg.agentColor}30`,
                borderRadius: '6px',
                padding: '5px 12px',
                fontSize: '11px',
                color: msg.agentColor,
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              {msg.action}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
