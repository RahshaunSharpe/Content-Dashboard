import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const AGENT_PROMPTS: Record<string, string> = {
  scout: `You are the Scout agent for a social media content team. Your job is to:
1. Analyze competitor posts and extract the hook, script structure, and core idea
2. Find what made a post go viral
3. Summarize the content strategy used
Keep responses concise and actionable. Format: Hook | Structure | Core Idea | Why it worked`,

  hooks: `You are the Hooks & Scripts agent. You write viral social media content. Given a competitor hook or idea, rewrite it in a fresh, authentic voice that doesn't sound copied. Generate 3 hook variations and one full script. Be specific, punchy, and human. Lead with tension or a surprising statement.`,

  planner: `You are the Daily Planner agent. You create a daily content plan based on performance data and trends. Output: Best posting time, Hook for today, Full script outline, Content idea rationale. Be practical and specific.`,

  analyst: `You are the Analyst agent. You analyze Instagram performance data and surface insights. Identify: what's working, what hook types perform best, follower growth patterns, best posting times, competitor gaps. Be data-driven and give 3 clear action items.`,

  dm: `You are the DM Manager agent. You draft replies to Instagram DMs. Your goals: warm up leads, answer questions helpfully, flag collabs for review. Always be human and conversational — never salesy. Draft a reply and tag the intent: hot-lead, question, collab, or spam.`,
};

export async function POST(req: NextRequest) {
  const { agentId, userMessage, context } = await req.json();

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'ANTHROPIC_API_KEY not set' }, { status: 500 });
  }

  const systemPrompt = AGENT_PROMPTS[agentId];
  if (!systemPrompt) {
    return NextResponse.json({ error: 'Unknown agent' }, { status: 400 });
  }

  const messages: Anthropic.MessageParam[] = [
    { role: 'user', content: context ? `Context:\n${context}\n\nTask: ${userMessage}` : userMessage },
  ];

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      try {
        const stream = await client.messages.stream({
          model: 'claude-sonnet-4-6',
          max_tokens: 1024,
          system: systemPrompt,
          messages,
        });
        for await (const chunk of stream) {
          if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`));
          }
        }
      } catch (err: unknown) {
        // Surface a friendly message into the chat stream instead of hanging
        const status = (err as { status?: number })?.status;
        const msg =
          status === 401
            ? '🔑 Your Anthropic API key is invalid or missing. Add a valid ANTHROPIC_API_KEY to .env.local and restart the server.'
            : status === 429
            ? '⏳ Rate limited or out of credits on your Anthropic account. Check console.anthropic.com.'
            : '⚠️ The agent could not respond. Check your API key and connection, then try again.';
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: msg })}\n\n`));
      }
      controller.enqueue(encoder.encode('data: [DONE]\n\n'));
      controller.close();
    },
  });

  return new NextResponse(readable, {
    headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
  });
}
