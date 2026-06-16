import { NextResponse } from 'next/server';

const AYR_BASE = 'https://api.ayrshare.com/api';

export async function GET() {
  const key = process.env.AYRSHARE_API_KEY;
  if (!key) {
    return NextResponse.json({ connected: false, error: 'AYRSHARE_API_KEY not set in .env.local' }, { status: 200 });
  }

  const headers = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };

  try {
    // 1. Who's connected?
    const userRes = await fetch(`${AYR_BASE}/user`, { headers });
    const user = await userRes.json();

    if (!userRes.ok) {
      return NextResponse.json({ connected: false, error: user?.message || 'Invalid Ayrshare key' }, { status: 200 });
    }

    const active: string[] = user.activeSocialAccounts || [];
    const igConnected = active.includes('instagram');
    const igProfile = (user.displayNames || []).find((d: { platform: string }) => d.platform === 'instagram');

    if (!igConnected) {
      return NextResponse.json({
        connected: false,
        keyValid: true,
        error: 'No Instagram account linked in your Ayrshare dashboard yet.',
        activeSocialAccounts: active,
      }, { status: 200 });
    }

    // 2. Instagram analytics (Ayrshare gates this behind a paid plan)
    let analytics: Record<string, unknown> = {};
    let analyticsAvailable = false;
    let analyticsNote: string | null = null;
    try {
      const aRes = await fetch(`${AYR_BASE}/analytics/social`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ platforms: ['instagram'] }),
      });
      const aJson = await aRes.json();
      if (aJson?.status === 'error' || aJson?.code === 169) {
        analyticsNote = 'Live analytics need an Ayrshare paid plan — stats shown are demo for now.';
      } else {
        analytics = aJson?.instagram?.analytics || aJson?.instagram || {};
        analyticsAvailable = analytics.followersCount != null;
      }
    } catch {
      analyticsNote = 'Could not load analytics.';
    }

    return NextResponse.json({
      connected: true,
      keyValid: true,
      analyticsAvailable,
      analyticsNote,
      profile: {
        id: igProfile?.id || igProfile?.userId || 'ig',
        username: igProfile?.displayName || igProfile?.username || 'instagram',
        media_count: analytics.mediaCount ?? null,
        profileImage: igProfile?.userImage || null,
      },
      analytics: {
        followers: analytics.followersCount ?? null,
        following: analytics.followsCount ?? null,
        posts: analytics.mediaCount ?? null,
      },
      activeSocialAccounts: active,
    }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ connected: false, error: 'Could not reach Ayrshare. Try again.' }, { status: 200 });
  }
}
