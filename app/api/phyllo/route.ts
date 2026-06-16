import { NextRequest, NextResponse } from 'next/server';

const ENVS: Record<string, string> = {
  // Phyllo has no "sandbox" host — its dev/test environment is "staging".
  sandbox: 'https://api.staging.getphyllo.com',
  staging: 'https://api.staging.getphyllo.com',
  production: 'https://api.getphyllo.com',
};

const RAW_ENV = process.env.PHYLLO_ENV || 'staging';
// Normalize for the Connect SDK, which expects "staging" or "production".
const ENV = RAW_ENV === 'sandbox' ? 'staging' : RAW_ENV;
const BASE = ENVS[RAW_ENV] || ENVS.staging;
const EXTERNAL_ID = 'content-team-primary-user';
const CLIENT_NAME = 'Content Team HQ';

function authHeaders() {
  const id = process.env.PHYLLO_CLIENT_ID || '';
  const secret = process.env.PHYLLO_CLIENT_SECRET || '';
  const token = Buffer.from(`${id}:${secret}`).toString('base64');
  return { Authorization: `Basic ${token}`, 'Content-Type': 'application/json' };
}

function keysPresent() {
  return !!(process.env.PHYLLO_CLIENT_ID && process.env.PHYLLO_CLIENT_SECRET);
}

// Find an existing user by external_id, or create one.
async function getOrCreateUser(headers: Record<string, string>) {
  const createRes = await fetch(`${BASE}/v1/users`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ name: 'Content Team Owner', external_id: EXTERNAL_ID }),
  });
  if (createRes.ok) {
    const u = await createRes.json();
    return u.id as string;
  }
  // Likely already exists — look it up
  const listRes = await fetch(`${BASE}/v1/users?limit=50&offset=0`, { headers });
  const list = await listRes.json();
  const found = (list.data || []).find((u: { external_id?: string }) => u.external_id === EXTERNAL_ID);
  return found?.id as string | undefined;
}

// POST { action: 'init' } → returns SDK token for Phyllo Connect (frontend linking)
export async function POST(req: NextRequest) {
  if (!keysPresent()) {
    return NextResponse.json({ error: 'PHYLLO_CLIENT_ID / PHYLLO_CLIENT_SECRET not set in .env.local' }, { status: 200 });
  }
  const headers = authHeaders();
  try {
    const userId = await getOrCreateUser(headers);
    if (!userId) return NextResponse.json({ error: 'Could not create Phyllo user (check keys / environment)' }, { status: 200 });

    const tokenRes = await fetch(`${BASE}/v1/sdk-tokens`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ user_id: userId, products: ['IDENTITY', 'ENGAGEMENT'] }),
    });
    const tokenJson = await tokenRes.json();
    if (!tokenRes.ok || !tokenJson.sdk_token) {
      return NextResponse.json({ error: tokenJson?.message || 'Could not create SDK token' }, { status: 200 });
    }

    return NextResponse.json({
      userId,
      token: tokenJson.sdk_token,
      environment: ENV,
      clientDisplayName: CLIENT_NAME,
    }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Could not reach Phyllo.' }, { status: 200 });
  }
}

// GET → connected account + real analytics for the user's Instagram
export async function GET() {
  if (!keysPresent()) {
    return NextResponse.json({ connected: false, error: 'Phyllo keys not set' }, { status: 200 });
  }
  const headers = authHeaders();
  try {
    const userId = await getOrCreateUser(headers);
    if (!userId) return NextResponse.json({ connected: false, error: 'No Phyllo user' }, { status: 200 });

    // Connected accounts for this user
    const accRes = await fetch(`${BASE}/v1/accounts?user_id=${userId}&limit=50&offset=0`, { headers });
    const accJson = await accRes.json();
    const accounts = accJson.data || [];
    const platformName = (a: { work_platform?: { name?: string } }) => (a.work_platform?.name || '').toLowerCase();
    const platforms: string[] = accounts
      .map(platformName)
      .map((n: string) => (n.includes('instagram') ? 'instagram' : n.includes('tiktok') ? 'tiktok' : n.includes('youtube') ? 'youtube' : n))
      .filter(Boolean);
    // Prefer Instagram as the primary analytics source, else first supported account
    const ig =
      accounts.find((a: { work_platform?: { name?: string } }) => platformName(a).includes('instagram')) ||
      accounts.find((a: { work_platform?: { name?: string } }) => platformName(a).includes('tiktok'));

    if (!ig) {
      return NextResponse.json({ connected: false, error: 'No Instagram or TikTok account linked in Phyllo yet.', accountCount: accounts.length }, { status: 200 });
    }
    const primaryPlatform = platformName(ig).includes('tiktok') ? 'tiktok' : 'instagram';

    // Profile (followers, following, posts live in reputation)
    let followers: number | null = null;
    let following: number | null = null;
    let posts: number | null = null;
    let username: string | null = ig.username || ig.platform_username || null;
    try {
      const profRes = await fetch(`${BASE}/v1/profiles?account_id=${ig.id}`, { headers });
      const profJson = await profRes.json();
      const prof = (profJson.data || [])[0] || profJson;
      const rep = prof?.reputation || {};
      followers = rep.follower_count ?? null;
      following = rep.following_count ?? null;
      posts = rep.content_count ?? null;
      username = prof?.platform_username || username;
    } catch {
      // profile optional
    }

    return NextResponse.json({
      connected: true,
      analyticsAvailable: followers != null,
      primaryPlatform,
      platforms,
      profile: { id: ig.id, username: username || primaryPlatform, media_count: posts },
      analytics: { followers, following, posts },
      environment: ENV,
    }, { status: 200 });
  } catch {
    return NextResponse.json({ connected: false, error: 'Could not reach Phyllo.' }, { status: 200 });
  }
}
