'use client';
import { Agent } from '@/lib/types';
import { useState, useRef, useEffect } from 'react';
import HologramHead from './HologramHead';

interface Message {
  role: 'user' | 'agent';
  content: string;
  streaming?: boolean;
}

interface Props {
  agent: Agent;
  onClose: () => void;
}

const QUICK_PROMPTS: Record<string, string[]> = {
  scout: [
    'Find top posts in my niche today',
    'Extract hook from this URL: ',
    'Who are my top 5 competitors?',
    'What hook styles are trending?',
  ],
  hooks: [
    'Write 3 hooks for my next video',
    'Remix the competitor hook I give you',
    'Write a full video script',
    'Give me a contrast-opener hook',
  ],
  planner: [
    "Build today's content brief",
    'What should I post this week?',
    'Best time to post today?',
    'Create a 7-day content calendar',
  ],
  analyst: [
    'How are my last 5 posts performing?',
    'What hook type works best for me?',
    'Where do I stand vs competitors?',
    'What should I do differently?',
  ],
  dm: [
    'Show me warm leads',
    'Draft reply to coaching inquiry',
    'Review my pending DMs',
    'Draft a collab response',
  ],
};

export default function AgentChat({ agent, onClose }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'agent',
      content: `Hey! I'm your ${agent.name} agent. ${agent.description}. What do you need?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async (text?: string) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');
    setLoading(true);

    const userMsg: Message = { role: 'user', content: msg };
    setMessages((prev) => [...prev, userMsg]);

    const agentMsg: Message = { role: 'agent', content: '', streaming: true };
    setMessages((prev) => [...prev, agentMsg]);

    try {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentId: agent.id, userMessage: msg }),
      });

      if (!res.body) throw new Error('No stream');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') break;
            try {
              const { text } = JSON.parse(data);
              accumulated += text;
              setMessages((prev) => {
                const copy = [...prev];
                copy[copy.length - 1] = { role: 'agent', content: accumulated, streaming: true };
                return copy;
              });
            } catch {}
          }
        }
      }

      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = { role: 'agent', content: accumulated, streaming: false };
        return copy;
      });
    } catch (err) {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: 'agent',
          content: '⚠️ Set your ANTHROPIC_API_KEY in .env.local to activate agents.',
          streaming: false,
        };
        return copy;
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(8px)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
      onClick={onClose}
    >
      <div
        className="glass slide-in"
        style={{ width: '100%', maxWidth: '640px', maxHeight: '85vh', display: 'flex', flexDirection: 'column' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <HologramHead agentId={agent.id} color={agent.color} size={42} animated />
          <div>
            <div style={{ fontSize: '14px', fontWeight: 700 }}>{agent.name}</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>AI Agent — always ready</div>
          </div>
          <button
            onClick={onClose}
            style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '18px' }}
          >
            ✕
          </button>
        </div>

        {/* Quick prompts */}
        <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {(QUICK_PROMPTS[agent.id] || []).map((p) => (
            <button key={p} onClick={() => send(p)} className="chip chip-purple" style={{ cursor: 'pointer', border: 'none' }}>
              {p}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  maxWidth: '80%',
                  padding: '10px 14px',
                  borderRadius: msg.role === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                  background: msg.role === 'user'
                    ? `linear-gradient(135deg, ${agent.color}30, ${agent.color}15)`
                    : 'var(--bg-card)',
                  border: `1px solid ${msg.role === 'user' ? agent.color + '30' : 'var(--border)'}`,
                  fontSize: '13px',
                  lineHeight: 1.6,
                  color: 'var(--text-primary)',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {msg.content}
                {msg.streaming && <span className="pulse" style={{ color: agent.color }}>▌</span>}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)', display: 'flex', gap: '10px' }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send()}
            placeholder={`Ask ${agent.name} anything...`}
            style={{
              flex: 1,
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '10px 14px',
              color: 'var(--text-primary)',
              fontSize: '13px',
              outline: 'none',
            }}
          />
          <button
            onClick={() => send()}
            disabled={loading || !input.trim()}
            className="btn-primary"
            style={{ flexShrink: 0, background: `linear-gradient(135deg, ${agent.color}cc, ${agent.color})`, opacity: loading ? 0.5 : 1 }}
          >
            {loading ? '...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
}
