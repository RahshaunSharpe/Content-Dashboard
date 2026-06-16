# Content Team HQ

An AI-powered content command center for creators and social teams. Five specialized agents (Scout, Hooks & Scripts, Daily Planner, Analyst, and DM Manager) work alongside a live analytics dashboard, competitor intelligence, and an optional Telegram command center, all wrapped in a premium dark interface.

You stay in the driver's seat: every agent action is surfaced for your review, and nothing is published or sent without your approval.

---

## What it does

- **Scout** — paste any Instagram, TikTok, or YouTube URL and extract the hook, structure, and core idea. Maintains a competitor watchlist with a daily digest.
- **Hooks & Scripts** — rewrites winning hooks in your voice and drafts full video scripts.
- **Daily Planner** — builds your content calendar and recommends the best posting windows.
- **Analyst** — tracks your real performance, compares you to competitors, and surfaces what is working.
- **DM Manager** — drafts replies and flags warm leads. You approve before anything sends.
- **Analytics dashboard** — bespoke, hand-built charts (growth curve, performance gauge, hook distribution, competitor ranking) in a bento layout.
- **Telegram command center** (optional) — morning reports and alerts pushed to your phone.

---

## Tech stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Anthropic Claude** for the agents (streaming)
- **Ayrshare** for Instagram connection and publishing
- **Zustand** for client state
- Hand-built **SVG** charts (no chart library)

---

## How the keys work (read this before sharing)

This repository contains **code only**. It does **not** contain any API keys. Your secrets live in a local `.env.local` file, which is gitignored and never committed.

That means **every person who runs this project supplies their own keys.** When you clone the repo, you create your own `.env.local` and plug in:

| Key | What it powers | Where to get it | Required |
| --- | --- | --- | --- |
| `ANTHROPIC_API_KEY` | The five AI agents | [console.anthropic.com](https://console.anthropic.com) | Yes (for agents) |
| `AYRSHARE_API_KEY` | Instagram connect + publishing | [app.ayrshare.com](https://app.ayrshare.com) | Yes (for real IG) |
| `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` | Telegram reports | [@BotFather](https://t.me/BotFather) | Optional |

You are **not** sharing your own Ayrshare or Anthropic account by sharing this repo. Each user runs on their own keys and pays for their own usage.

> **Two ways to run this**
>
> 1. **Self-hosted (this repo):** technical users clone, add their own keys, and run it locally. Best for developers.
> 2. **Hosted product:** for non-technical end users, deploy it once (see Deployment) and let them log in. They never touch keys or code. This requires the multi-tenant setup on the roadmap below.

---

## Quick start

> Requires [Node.js 20+](https://nodejs.org) and npm.

```bash
# 1. Clone
git clone <your-repo-url>
cd content-team

# 2. Install dependencies
npm install

# 3. Set up your environment
cp .env.example .env.local
#   then open .env.local and fill in your keys

# 4. Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The app runs on realistic **demo data out of the box** — you can explore the full interface before adding any keys. Add keys to switch features from demo to live.

---

## Connecting Instagram

This project uses **Ayrshare** so you can connect Instagram without going through Meta's app review.

1. Set your Instagram account to **Business or Creator** (a free toggle in the Instagram app). This is a Meta requirement for any data access.
2. Create a free [Ayrshare](https://app.ayrshare.com) account and link your Instagram in their dashboard.
3. Copy your Ayrshare API key into `AYRSHARE_API_KEY` in `.env.local` and restart the server.
4. In the app, click **Connect Instagram**.

**Free vs paid:** Ayrshare's free plan supports connecting accounts and publishing posts. Live analytics (followers, reach, insights) require Ayrshare's paid plan. Until then, the dashboard shows demo analytics and clearly labels them as such.

---

## Analytics & plan limits

The Analytics tab adapts to what your connection can provide. There are three states, and the app handles all of them without errors:

| State | When | What you see |
| --- | --- | --- |
| **Demo** | Not connected | Sample charts, labeled "30-day demo" |
| **Locked** | Connected on Ayrshare's free plan | Sample charts + an "🔒 Live analytics are locked" banner with an upgrade link. Connection and publishing still work. |
| **Live** | Connected with analytics access (Ayrshare paid plan, or your own Meta app) | Your real follower and reach numbers, labeled "● Live" |

**Why analytics are locked on free:** Ayrshare gates its analytics endpoint behind a paid plan (`code 169`). You have two ways to unlock real numbers:

1. **Upgrade Ayrshare** to a paid plan (fastest, but a recurring cost).
2. **Use your own Meta app** via Instagram's Graph API (free, but requires Meta App Review and a Meta account in good standing).

The code is already wired for live data: the moment analytics become available from either source, the dashboard switches from sample to real numbers automatically. No code changes needed.

> **Current scope:** Instagram only. TikTok and YouTube are shown as "coming soon" and are not wired up yet.

---

## Deployment

Deploy to [Vercel](https://vercel.com) in a few minutes:

1. Push your repo to GitHub.
2. Import it into Vercel.
3. Add your environment variables in the Vercel project settings (do **not** commit `.env.local`).
4. Deploy.

---

## Security

- **Never commit `.env.local`.** It is gitignored by default. Keep it that way.
- If a key is ever exposed, rotate it immediately in the provider's dashboard.
- Use separate keys for development and production.

---

## Roadmap

- **Multi-tenant mode** — user accounts + database so a single hosted deployment can serve many customers, each connecting their own Instagram via Ayrshare profiles. This is what turns the self-hosted tool into a sellable product.
- **Automated publishing** — agents post approved content directly to your connected account.
- **Native Meta integration** — optional first-party Instagram login as an alternative to Ayrshare.

---

## License

Add your license here (for example, MIT) before sharing publicly.
