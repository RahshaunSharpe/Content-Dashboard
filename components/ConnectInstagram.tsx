'use client';
import { useState } from 'react';
import { useInstagram } from '@/lib/useInstagram';
import { openPhylloConnect } from '@/lib/phylloConnect';

interface Props {
  onClose: () => void;
}

export default function ConnectInstagram({ onClose }: Props) {
  const { loadViaAyrshare, loadViaPhyllo, loading, error, connected, profile, followers, analyticsNote, analyticsAvailable, disconnect } = useInstagram();
  const [justConnected, setJustConnected] = useState(false);
  const [phylloBusy, setPhylloBusy] = useState(false);
  const [phylloError, setPhylloError] = useState<string | null>(null);

  const handleConnect = async () => {
    const ok = await loadViaAyrshare();
    if (ok) setJustConnected(true);
  };

  const handlePhyllo = () => {
    setPhylloError(null);
    setPhylloBusy(true);
    openPhylloConnect(
      async () => { await loadViaPhyllo(); setPhylloBusy(false); },
      (msg) => { setPhylloError(msg); setPhylloBusy(false); }
    );
  };

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 60,
        background: 'oklch(0.1 0.03 280 / 0.7)', backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
      }}
      onClick={onClose}
    >
      <div className="glass slide-in" style={{ width: '100%', maxWidth: 520, maxHeight: '88vh', overflowY: 'auto', padding: 28 }} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg, oklch(0.7 0.2 30), oklch(0.62 0.24 350))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, boxShadow: '0 0 20px oklch(0.65 0.22 350 / 0.4)' }}>📸</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 750, color: 'var(--text-primary)' }}>Connect Instagram</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Via Ayrshare — no Meta approval needed</div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 20 }}>✕</button>
        </div>

        {connected && !justConnected ? (
          <ConnectedState username={profile?.username} followers={followers} note={analyticsNote} onDisconnect={disconnect} onClose={onClose} />
        ) : justConnected ? (
          <SuccessState username={profile?.username} followers={followers} note={analyticsNote} onClose={onClose} />
        ) : (
          <>
            {/* Steps */}
            <div style={{ background: 'oklch(0.26 0.045 282)', border: '1px solid var(--border)', borderRadius: 12, padding: 16, marginBottom: 18 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--purple)', letterSpacing: '0.08em', marginBottom: 12, textTransform: 'uppercase' }}>
                One-time setup (2 min)
              </div>
              <ol style={{ fontSize: 12.5, color: 'var(--text-secondary)', paddingLeft: 18, lineHeight: 2, margin: 0 }}>
                <li>Make sure your IG is a <strong style={{ color: 'var(--text-primary)' }}>Business or Creator</strong> account (free toggle in IG settings)</li>
                <li>In your <a href="https://app.ayrshare.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)', fontWeight: 600 }}>Ayrshare dashboard</a>, click <strong style={{ color: 'var(--text-primary)' }}>Link Account → Instagram</strong> and log in</li>
                <li>Make sure <code style={{ color: 'var(--purple)' }}>AYRSHARE_API_KEY</code> is in your <code style={{ color: 'var(--purple)' }}>.env.local</code> and the server is restarted</li>
                <li>Hit the button below 👇</li>
              </ol>
            </div>

            {error && <div style={{ fontSize: 12, color: 'var(--pink)', marginBottom: 12 }}>⚠ {error}</div>}

            <button onClick={handleConnect} disabled={loading} className="btn-primary" style={{ width: '100%', padding: 12, opacity: loading ? 0.5 : 1 }}>
              {loading ? 'Checking connection…' : 'Connect Instagram →'}
            </button>

            <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 12, lineHeight: 1.6, textAlign: 'center' }}>
              🔒 Your Ayrshare key stays on the server. Instagram login happens on Ayrshare's secure page.
            </div>
          </>
        )}

        {/* ── Live analytics via Phyllo ── */}
        <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 15 }}>📊</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>Live Analytics</span>
            <span className={`chip ${analyticsAvailable ? 'chip-green' : 'chip-amber'}`} style={{ marginLeft: 'auto' }}>
              {analyticsAvailable ? '● Connected' : 'Optional'}
            </span>
          </div>
          {analyticsAvailable ? (
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              ✅ Real follower &amp; reach numbers are flowing into your dashboard.
            </div>
          ) : (
            <>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 12 }}>
                Ayrshare handles posting. Connect <strong style={{ color: 'var(--text-primary)' }}>Phyllo</strong> to pull your real Instagram numbers (free dev tier).
              </div>
              {phylloError && <div style={{ fontSize: 12, color: 'var(--pink)', marginBottom: 10 }}>⚠ {phylloError}</div>}
              <button onClick={handlePhyllo} disabled={phylloBusy} className="btn-ghost" style={{ width: '100%', opacity: phylloBusy ? 0.5 : 1 }}>
                {phylloBusy ? 'Opening Phyllo…' : '📊 Connect live analytics (Phyllo)'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SuccessState({ username, followers, note, onClose }: { username?: string; followers?: number | null; note?: string | null; onClose: () => void }) {
  return (
    <div style={{ textAlign: 'center', padding: '20px 0' }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
      <div style={{ fontSize: 18, fontWeight: 750, color: 'var(--green)', marginBottom: 8 }}>Connected!</div>
      <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6 }}>@{username} is now linked. Your agents can publish to it.</div>
      {followers != null && <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{followers.toLocaleString()} followers syncing</div>}
      {note && (
        <div style={{ fontSize: 11, color: 'var(--amber)', marginTop: 12, lineHeight: 1.5, maxWidth: 360, marginInline: 'auto' }}>
          ℹ️ {note}
        </div>
      )}
      <button onClick={onClose} className="btn-primary" style={{ marginTop: 20 }}>Go to dashboard →</button>
    </div>
  );
}

function ConnectedState({ username, followers, note, onDisconnect, onClose }: { username?: string; followers?: number | null; note?: string | null; onDisconnect: () => void; onClose: () => void }) {
  return (
    <div>
      <div style={{ background: 'oklch(0.8 0.17 165 / 0.1)', border: '1px solid oklch(0.8 0.17 165 / 0.3)', borderRadius: 12, padding: 16, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div className="status-dot status-active pulse" />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>@{username}</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Connected{followers != null ? ` · ${followers.toLocaleString()} followers` : ''}</div>
        </div>
        <span className="chip chip-green">Live</span>
      </div>
      {note && (
        <div style={{ fontSize: 11, color: 'var(--amber)', marginBottom: 14, lineHeight: 1.5 }}>ℹ️ {note}</div>
      )}
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={onClose} className="btn-primary" style={{ flex: 1 }}>Done</button>
        <button onClick={onDisconnect} className="btn-ghost" style={{ flex: 1 }}>Disconnect</button>
      </div>
    </div>
  );
}
