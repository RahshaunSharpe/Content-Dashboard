import { NextRequest, NextResponse } from 'next/server';

const TG_API = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}`;

export async function POST(req: NextRequest) {
  const { chatId, message, buttons } = await req.json();

  if (!process.env.TELEGRAM_BOT_TOKEN) {
    return NextResponse.json({ error: 'Telegram bot token not configured' }, { status: 500 });
  }

  const targetId = chatId || process.env.TELEGRAM_CHAT_ID;
  if (!targetId) {
    return NextResponse.json({ error: 'No chat ID' }, { status: 400 });
  }

  const body: Record<string, unknown> = {
    chat_id: targetId,
    text: message,
    parse_mode: 'Markdown',
  };

  if (buttons?.length) {
    body.reply_markup = {
      inline_keyboard: [buttons.map((b: { label: string; data: string }) => ({
        text: b.label,
        callback_data: b.data,
      }))],
    };
  }

  const res = await fetch(`${TG_API}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return NextResponse.json(data);
}

// Webhook handler — Telegram sends updates here
export async function GET(req: NextRequest) {
  // For setting up webhook info
  const res = await fetch(`${TG_API}/getWebhookInfo`);
  const data = await res.json();
  return NextResponse.json(data);
}
