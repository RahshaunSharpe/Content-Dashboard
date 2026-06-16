'use client';
import { useState } from 'react';
import { SCOUT_POSTS } from '@/lib/mockData';
import type { ScoutPost } from '@/lib/types';
import { RadialGauge } from './Charts';

const PLATFORM_META: Record<string, { color: string; icon: string; label: string }> = {
  instagram: { color: '#e1306c', icon: '📸', label: 'Instagram' },
  tiktok: { color: '#ff3b5c', icon: '🎵', label: 'TikTok' },
  youtube: { color: '#ff0000', icon: '▶️', label: 'YouTube' },
};

function viralityScore(views?: number) {
  if (!views) return 50;
  return Math.min(99, Math.round((Math.log10(views) / 7) * 100));
}

function fmt(n?: number) {
  if (!n) return '0';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return `${n}`;
}

function ResultCard({ post, featured }: { post: ScoutPost & { whyItWorked?: string; remixIdea?: string; hookType?: string }; featured?: boolean }) {
  const meta = PLATFORM_META[post.platform] || PLATFORM_META.instagram;
  const score = viralityScore(post.views);
  return (
    <div
      className="glass"
      style={{
        padding: 0,
        overflow: 'hidden',
        gridColumn: featured ? 'span 12' : 'span 6',
        display: 'grid',
        gridTemplateColumns: featured ? '200px 1fr 170px' : '1fr',
        ...(featured ? { boxShadow: `0 4px 16px oklch(0.08 0.03 280 / 0.45), inset 0 1px 0 oklch(0.95 0.02 285 / 0.08), 0 0 44px ${meta.color}22` } : {}),
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          position: 'relative',
          minHeight: featured ? 200 : 120,
          background: `linear-gradient(150deg, ${meta.color}33, oklch(0.22 0.04 282))`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRight: featured ? '1px solid var(--border)' : 'none',
        }}
      >
        <div style={{ width: 54, height: 54, borderRadius: '50%', background: 'oklch(0.98 0.01 285 / 0.12)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, border: '1px solid oklch(0.98 0.01 285 / 0.2)' }}>▶</div>
        <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, background: 'oklch(0.15 0.03 280 / 0.7)', backdropFilter: 'blur(8px)', fontSize: 11, fontWeight: 600, color: meta.color }}>
          <span>{meta.icon}</span> {meta.label}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: featured ? '20px 22px' : '16px 18px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{post.handle}</span>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>👁 {fmt(post.views)}</span>
          <span style={{ fontSize: 11, color: 'var(--pink)' }}>❤ {fmt(post.likes)}</span>
          {post.hookType && <span className="chip chip-purple" style={{ marginLeft: 'auto' }}>{post.hookType}</span>}
        </div>

        <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>The Hook</div>
        <div style={{ fontSize: featured ? 16 : 13.5, color: 'var(--purple)', fontStyle: 'italic', lineHeight: 1.45, marginBottom: 12, fontWeight: 500 }}>
          "{post.hook}"
        </div>

        {post.summary && (
          <>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Structure</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 12 }}>{post.summary}</div>
          </>
        )}

        <div style={{ background: 'oklch(0.80 0.17 165 / 0.08)', border: '1px solid oklch(0.80 0.17 165 / 0.2)', borderRadius: 10, padding: '10px 12px', marginBottom: 14 }}>
          <div style={{ fontSize: 10, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3, fontWeight: 600 }}>💡 Remix for you</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{post.remixIdea || post.idea}</div>
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 'auto', flexWrap: 'wrap' }}>
          <button className="btn-primary" style={{ background: `linear-gradient(135deg, ${meta.color}cc, ${meta.color})` }}>✍️ Remix Hook</button>
          <button className="btn-ghost">📝 Full Script</button>
          <button className="btn-ghost">📅 Add to Plan</button>
        </div>
      </div>

      {/* Virality gauge (featured only) */}
      {featured && (
        <div style={{ padding: 20, borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Virality</div>
          <RadialGauge value={score} max={100} color={meta.color} size={120} label={`${score}`} sub="score" />
          <div style={{ fontSize: 10.5, color: 'var(--text-secondary)', textAlign: 'center', lineHeight: 1.4 }}>
            {post.whyItWorked || 'High-tension opener drives full watch-through'}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ScoutPanel() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState<ScoutPost[]>(SCOUT_POSTS);
  const [tab, setTab] = useState<'extract' | 'monitor'>('extract');
  const [competitors, setCompetitors] = useState(['@rival_creator', '@content_king', '@niche_expert']);
  const [newCompetitor, setNewCompetitor] = useState('');

  const extract = async () => {
    if (!url.trim() || loading) return;
    setLoading(true);
    try {
      const res = await fetch('/api/scout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data = await res.json();
      if (!data.error) {
        setPosts((prev) => [{ id: Date.now().toString(), ...data }, ...prev]);
        setUrl('');
      } else {
        alert('Could not analyze that URL: ' + data.error);
      }
    } catch {
      alert('Network error analyzing URL');
    } finally {
      setLoading(false);
    }
  };

  const addCompetitor = () => {
    const h = newCompetitor.trim();
    if (h && !competitors.includes(h)) {
      setCompetitors((prev) => [...prev, h.startsWith('@') ? h : '@' + h]);
      setNewCompetitor('');
    }
  };

  return (
    <div>
      {/* Header + tabs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22 }}>🔭</span>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.02em' }}>Scout</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Competitor intelligence & hook extraction</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6, marginLeft: 'auto', background: 'oklch(0.22 0.04 282 / 0.6)', padding: 4, borderRadius: 12, border: '1px solid var(--border)' }}>
          {(['extract', 'monitor'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '7px 16px', borderRadius: 9, border: 'none', cursor: 'pointer',
                fontSize: 12, fontWeight: 650,
                background: tab === t ? 'linear-gradient(135deg, oklch(0.62 0.22 298), oklch(0.60 0.24 350))' : 'transparent',
                color: tab === t ? '#fff' : 'var(--text-muted)',
                boxShadow: tab === t ? '0 2px 10px oklch(0.55 0.22 320 / 0.4)' : 'none',
                transition: 'all 0.2s',
              }}
            >
              {t === 'extract' ? '🔗 Extract URL' : '👁 Watchlist'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'extract' ? (
        <>
          {/* URL input bar */}
          <div className="glass" style={{ padding: 16, marginBottom: 18, display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{ fontSize: 18, paddingLeft: 6 }}>🔗</span>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && extract()}
              placeholder="Paste any Instagram, TikTok or YouTube post URL — Scout extracts the hook, structure & idea"
              style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                color: 'var(--text-primary)', fontSize: 13,
              }}
            />
            <button onClick={extract} disabled={loading} className="btn-primary" style={{ opacity: loading ? 0.5 : 1, flexShrink: 0 }}>
              {loading ? 'Analyzing…' : 'Extract →'}
            </button>
          </div>

          {/* Results bento */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
            {posts.map((post, i) => (
              <ResultCard key={post.id} post={post} featured={i === 0} />
            ))}
          </div>
        </>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
          {/* Watchlist */}
          <div className="glass" style={{ gridColumn: 'span 7', padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span className="status-dot status-active pulse" />
              <span style={{ fontSize: 12.5, fontWeight: 700 }}>Monitored Accounts</span>
              <span className="chip chip-purple" style={{ marginLeft: 'auto' }}>{competitors.length} tracked</span>
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.5 }}>
              Scout checks these every morning and pushes their best-performing post to your Telegram.
            </div>
            {competitors.map((c) => (
              <div key={c} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: 'oklch(0.22 0.04 282 / 0.5)', border: '1px solid var(--border)', borderRadius: 12, marginBottom: 8 }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, background: 'oklch(0.74 0.18 298 / 0.18)', border: '1px solid oklch(0.74 0.18 298 / 0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: 'var(--purple)' }}>
                  {c.replace('@', '')[0].toUpperCase()}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{c}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--green)' }}>● Active · last checked 2h ago</div>
                </div>
                <button onClick={() => setCompetitors((p) => p.filter((x) => x !== c))} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16 }}>✕</button>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <input
                value={newCompetitor}
                onChange={(e) => setNewCompetitor(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addCompetitor()}
                placeholder="@competitor_handle"
                style={{ flex: 1, background: 'oklch(0.2 0.04 282)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 14px', color: 'var(--text-primary)', fontSize: 12.5, outline: 'none' }}
              />
              <button onClick={addCompetitor} className="btn-primary">Add</button>
            </div>
          </div>

          {/* Morning digest preview */}
          <div className="glass" style={{ gridColumn: 'span 5', padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <span>🌅</span>
              <span style={{ fontSize: 12.5, fontWeight: 700 }}>Tomorrow's Digest</span>
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>
              At 8:00 AM Scout will surface the single best post across your watchlist, with the hook pre-extracted and a remix ready.
            </div>
            <div style={{ background: 'oklch(0.74 0.18 298 / 0.08)', border: '1px solid oklch(0.74 0.18 298 / 0.2)', borderRadius: 12, padding: 14 }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Sample digest</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                🔭 <strong>@rival_creator</strong> posted a reel now at <strong style={{ color: 'var(--purple)' }}>2.1M views</strong>. Hook: "The reason most people fail..." Want it remixed?
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
