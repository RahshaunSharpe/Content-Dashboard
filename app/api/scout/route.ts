import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const { url } = await req.json();

  if (!url) return NextResponse.json({ error: 'URL required' }, { status: 400 });
  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ error: 'API key not set' }, { status: 500 });

  // Detect platform
  const platform = url.includes('tiktok') ? 'tiktok' : url.includes('youtube') ? 'youtube' : 'instagram';

  // In production: use platform APIs or a scraping service. Here we use Claude to simulate analysis.
  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 800,
    system: `You are a viral content analyst. When given a social media URL, simulate what a high-performing post at that URL might look like and extract its strategy.

    Respond in this exact JSON format:
    {
      "handle": "@example_creator",
      "views": 1500000,
      "likes": 120000,
      "hook": "The opening line or visual hook of the video",
      "summary": "Brief description of the content structure",
      "idea": "The core content idea / angle being used",
      "whyItWorked": "The psychological reason this performed well",
      "hookType": "contrast|result-first|question|secret-reveal|challenge|framework",
      "remixIdea": "How YOU could make a version of this for your audience"
    }`,
    messages: [{ role: 'user', content: `Analyze this ${platform} post: ${url}` }],
  });

  const text = response.content[0].type === 'text' ? response.content[0].text : '';

  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const data = jsonMatch ? JSON.parse(jsonMatch[0]) : {};
    return NextResponse.json({ platform, url, ...data, fetchedAt: new Date().toISOString() });
  } catch {
    return NextResponse.json({ error: 'Failed to parse', raw: text }, { status: 500 });
  }
}
