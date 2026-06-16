import { NextRequest, NextResponse } from 'next/server';

const IG_API_BASE = 'https://graph.instagram.com';

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token') || process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!token) {
    // Return mock data if no token
    return NextResponse.json({
      connected: false,
      message: 'Connect your Instagram account to see real stats',
      mockData: true,
    });
  }

  try {
    // Fetch basic profile
    const profileRes = await fetch(
      `${IG_API_BASE}/me?fields=id,username,account_type,media_count&access_token=${token}`
    );
    const profile = await profileRes.json();

    if (profile.error) {
      return NextResponse.json({ error: profile.error.message, connected: false }, { status: 400 });
    }

    // Fetch recent media
    const mediaRes = await fetch(
      `${IG_API_BASE}/me/media?fields=id,caption,media_type,thumbnail_url,permalink,timestamp,like_count,comments_count&limit=20&access_token=${token}`
    );
    const media = await mediaRes.json();

    return NextResponse.json({
      connected: true,
      profile,
      media: media.data || [],
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch Instagram data', connected: false }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  // Exchange code for token (OAuth flow)
  const { code } = await req.json();

  if (!code) return NextResponse.json({ error: 'Code required' }, { status: 400 });
  if (!process.env.INSTAGRAM_CLIENT_ID || !process.env.INSTAGRAM_CLIENT_SECRET) {
    return NextResponse.json({ error: 'Instagram app credentials not configured' }, { status: 500 });
  }

  const params = new URLSearchParams({
    client_id: process.env.INSTAGRAM_CLIENT_ID,
    client_secret: process.env.INSTAGRAM_CLIENT_SECRET,
    grant_type: 'authorization_code',
    redirect_uri: process.env.NEXT_PUBLIC_URL + '/auth/instagram/callback',
    code,
  });

  const res = await fetch('https://api.instagram.com/oauth/access_token', {
    method: 'POST',
    body: params,
  });

  const data = await res.json();
  if (data.error_type) {
    return NextResponse.json({ error: data.error_message }, { status: 400 });
  }

  return NextResponse.json({ access_token: data.access_token, user_id: data.user_id });
}
