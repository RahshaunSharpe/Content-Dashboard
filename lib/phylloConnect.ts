'use client';

// Loads the Phyllo Connect web SDK once.
function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (Array.from(document.scripts).some((s) => s.src === src)) return resolve();
    const el = document.createElement('script');
    el.src = src;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error('Failed to load Phyllo SDK'));
    document.body.appendChild(el);
  });
}

interface PhylloConfig {
  clientDisplayName: string;
  environment: string;
  userId: string;
  token: string;
}

// Opens the Phyllo Connect popup so the user links their Instagram for analytics.
// Calls onConnected() once an account is linked.
export async function openPhylloConnect(onConnected: () => void, onError: (msg: string) => void) {
  try {
    const res = await fetch('/api/phyllo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'init' }),
    });
    const cfg: PhylloConfig & { error?: string } = await res.json();
    if (cfg.error) return onError(cfg.error);

    await loadScript('https://cdn.getphyllo.com/connect/v2/phyllo-connect.js');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const PhylloConnect = (window as any).PhylloConnect;
    if (!PhylloConnect) return onError('Phyllo SDK unavailable.');

    const connect = PhylloConnect.initialize({
      clientDisplayName: cfg.clientDisplayName,
      environment: cfg.environment,
      userId: cfg.userId,
      token: cfg.token,
      redirect: false,
    });
    // Phyllo validates each callback's parameter count — declare the exact arity it expects.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    connect.on('accountConnected', (_accountId: string, _workplatformId: string, _userId: string) => onConnected());
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    connect.on('accountDisconnected', (_accountId: string, _workplatformId: string, _userId: string) => {});
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    connect.on('tokenExpired', (_userId: string) => onError('Session expired — please reconnect.'));
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    connect.on('exit', (_reason: string, _userId: string) => {});
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    connect.on('connectionFailure', (_type: string, _reason: string, _workplatformId: string) => onError('Connection failed — try again.'));
    connect.open();
  } catch (e) {
    onError(e instanceof Error ? e.message : 'Could not start Phyllo connect.');
  }
}
