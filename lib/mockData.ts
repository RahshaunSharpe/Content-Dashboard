import type { Agent, InstagramStats, Competitor, ScoutPost, ContentPlan, DMItem, TelegramMessage, VideoPerformance } from './types';

export const AGENTS: Agent[] = [
  {
    id: 'scout',
    name: 'Scout',
    emoji: '🔭',
    color: '#a78bfa',
    colorClass: 'purple',
    description: 'Finds top competitor posts & extracts hooks',
    status: 'active',
    lastAction: 'Found 2.1M view reel from @rival_creator',
    lastActionTime: '2 min ago',
  },
  {
    id: 'hooks',
    name: 'Hooks & Scripts',
    emoji: '✍️',
    color: '#f472b6',
    colorClass: 'pink',
    description: 'Rewrites competitor hooks in your voice',
    status: 'working',
    lastAction: 'Generated 3 hook variations for today',
    lastActionTime: '8 min ago',
  },
  {
    id: 'planner',
    name: 'Daily Planner',
    emoji: '📅',
    color: '#34d399',
    colorClass: 'green',
    description: 'Builds your content calendar daily',
    status: 'idle',
    lastAction: "Today's brief ready — best window 6–8 PM",
    lastActionTime: '1 hr ago',
  },
  {
    id: 'analyst',
    name: 'Analyst',
    emoji: '📊',
    color: '#fbbf24',
    colorClass: 'amber',
    description: 'Tracks stats & surfaces what\'s working',
    status: 'active',
    lastAction: 'Last reel hit 124K — 3× your avg reach',
    lastActionTime: '5 min ago',
  },
  {
    id: 'dm',
    name: 'DM Manager',
    emoji: '💬',
    color: '#60a5fa',
    colorClass: 'blue',
    description: 'Drafts replies — you approve before send',
    status: 'working',
    lastAction: '3 warm leads flagged — replies drafted',
    lastActionTime: '12 min ago',
  },
];

export const INSTAGRAM_STATS: InstagramStats = {
  followers: 12840,
  followersChange: 1243,
  avgReach: 48300,
  engagementRate: 6.4,
  totalPosts: 147,
  reelsPlays: 2100000,
  profileVisits: 8400,
  bestHookStyle: 'Contrast opener',
};

// 30-day trend datasets for charts
export const FOLLOWER_HISTORY = [
  11597, 11620, 11688, 11710, 11745, 11802, 11790, 11856, 11920, 11988,
  12015, 12090, 12134, 12110, 12188, 12245, 12302, 12356, 12330, 12410,
  12488, 12540, 12575, 12618, 12660, 12705, 12742, 12780, 12812, 12840,
];

export const ENGAGEMENT_HISTORY = [4.8, 5.1, 5.0, 5.4, 5.2, 5.9, 6.1, 5.8, 6.3, 6.0, 6.4, 6.2, 6.6, 6.4];

export const REACH_HISTORY = [32, 35, 41, 38, 44, 49, 46, 52, 48, 55, 51, 58, 54, 48.3];

export const HOOK_DISTRIBUTION = [
  { label: 'Contrast', value: 38, color: '#a78bfa' },
  { label: 'Result-first', value: 27, color: '#34d399' },
  { label: 'Question', value: 18, color: '#60a5fa' },
  { label: 'Secret', value: 11, color: '#f472b6' },
  { label: 'Challenge', value: 6, color: '#fbbf24' },
];

export const COMPETITORS: Competitor[] = [
  { handle: '@rival_creator', followers: 89000, engagementRate: 8.2, avgViews: 210000, score: 82, color: '#f472b6' },
  { handle: '@your_account', followers: 12840, engagementRate: 6.4, avgViews: 48300, score: 64, color: '#a78bfa' },
  { handle: '@content_king', followers: 54000, engagementRate: 5.1, avgViews: 95000, score: 57, color: '#60a5fa' },
  { handle: '@niche_expert', followers: 31000, engagementRate: 4.8, avgViews: 62000, score: 51, color: '#34d399' },
  { handle: '@daily_tips', followers: 22000, engagementRate: 3.9, avgViews: 38000, score: 43, color: '#fbbf24' },
];

export const SCOUT_POSTS: ScoutPost[] = [
  {
    id: '1',
    platform: 'instagram',
    url: 'https://www.instagram.com/reel/example1',
    handle: '@rival_creator',
    views: 2100000,
    likes: 184000,
    hook: 'The reason most people fail at this is something nobody talks about...',
    summary: 'Contrast hook → secret reveal → 3 actionable tips → CTA',
    idea: 'Expose the hidden reason your niche audience struggles — use personal story as proof',
    fetchedAt: '2 hours ago',
  },
  {
    id: '2',
    platform: 'tiktok',
    url: 'https://www.tiktok.com/@content_king/video/example2',
    handle: '@content_king',
    views: 890000,
    likes: 72000,
    hook: 'I gained 10K followers in 7 days doing this one thing...',
    summary: 'Result-first hook → credibility → breakdown → teaser → CTA',
    idea: 'Lead with a specific result + timeframe. Break down the exact process step by step.',
    fetchedAt: '5 hours ago',
  },
];

export const CONTENT_PLANS: ContentPlan[] = [
  {
    date: 'Today',
    bestPostTime: '6:30 PM',
    hook: "Here's what nobody tells you about growing on Instagram in 2025...",
    script: "Hook: 'Here's what nobody tells you...'\n\n[0-3s] Face to camera, direct stare\n[3-10s] State the problem — most creators post daily but see no growth\n[10-25s] The real reason: hooks over volume. Show the stat.\n[25-40s] Your 3-step framework\n[40-50s] Proof — show your own numbers\n[50-60s] CTA: 'Save this and try it today'",
    idea: 'Debunk the "post every day" myth. Show engagement-per-post beats raw volume.',
    status: 'approved',
  },
  {
    date: 'Tomorrow',
    bestPostTime: '7:00 PM',
    hook: 'I analyzed 100 viral reels — here\'s the pattern they all share...',
    script: 'Pattern analysis video — show the data, reveal the formula.',
    idea: 'Research angle: break down the structural pattern of viral content in your niche.',
    status: 'draft',
  },
];

export const DM_ITEMS: DMItem[] = [
  {
    id: '1',
    from: '@sarah_creator',
    message: 'Hey! Your content is amazing. Do you do 1-on-1 coaching? How much?',
    intent: 'hot-lead',
    draftReply: "Hey Sarah! Thanks so much — yes I do coaching! I have a few spots opening up. Want me to send you the details?",
    status: 'pending',
    receivedAt: '20 min ago',
  },
  {
    id: '2',
    from: '@mike_builder',
    message: 'What camera do you use? The quality is 🔥',
    intent: 'question',
    draftReply: "Thanks Mike! I shoot on iPhone 15 Pro with natural light — honestly gear matters way less than your hook. Happy to share my full setup if you want!",
    status: 'pending',
    receivedAt: '1 hr ago',
  },
  {
    id: '3',
    from: '@brand_deals_co',
    message: 'Hi! We\'d love to collaborate on a sponsored post. Interested?',
    intent: 'collab',
    draftReply: "Hey! Thanks for reaching out. Can you share more about the brand and what the collaboration would look like? What's your budget range?",
    status: 'pending',
    receivedAt: '3 hr ago',
  },
];

export const TELEGRAM_MESSAGES: TelegramMessage[] = [
  {
    id: '1',
    agent: 'Analyst',
    agentEmoji: '📊',
    agentColor: '#fbbf24',
    message: 'Your last Reel hit **124K views** — 3× your average reach. Hook type: contrast opener. The 6–8 PM post window is confirmed working for your audience.',
    action: '📋 View Full Report',
    timestamp: '9:02 AM',
  },
  {
    id: '2',
    agent: 'Scout',
    agentEmoji: '🔭',
    agentColor: '#a78bfa',
    message: 'Found a 2.1M view post from @rival_creator. Hook extracted: "The reason most people fail..." Want the full script remixed in your voice?',
    action: '🔥 Remix Script',
    timestamp: '9:15 AM',
  },
  {
    id: '3',
    agent: 'DM Manager',
    agentEmoji: '💬',
    agentColor: '#60a5fa',
    message: '3 new DMs flagged — 1 hot lead (coaching inquiry), 1 collab offer, 1 question. Draft replies are ready for your review.',
    action: '👀 Review Drafts',
    timestamp: '10:30 AM',
  },
  {
    id: '4',
    agent: 'Planner',
    agentEmoji: '📅',
    agentColor: '#34d399',
    message: "Today's content brief is live. Best posting window: **6:30 PM**. Hook approved. Script is ready to record.",
    action: '📱 See Full Plan',
    timestamp: '11:00 AM',
  },
];

export const VIDEO_PERFORMANCE: VideoPerformance[] = [
  { id: '1', thumbnail: '', caption: 'The reason most creators fail...', views: 124000, likes: 8900, comments: 342, shares: 1200, reach: 98000, engagementRate: 8.4, hookType: 'Contrast', postedAt: '2 days ago' },
  { id: '2', thumbnail: '', caption: 'I tried this for 30 days...', views: 89000, likes: 6200, comments: 211, shares: 890, reach: 71000, engagementRate: 6.8, hookType: 'Challenge', postedAt: '5 days ago' },
  { id: '3', thumbnail: '', caption: 'Nobody tells you this about growth', views: 67000, likes: 4800, comments: 178, shares: 560, reach: 54000, engagementRate: 5.9, hookType: 'Secret reveal', postedAt: '8 days ago' },
  { id: '4', thumbnail: '', caption: 'How I gained 1K followers in a week', views: 210000, likes: 18400, comments: 892, shares: 3400, reach: 187000, engagementRate: 10.7, hookType: 'Result-first', postedAt: '12 days ago' },
  { id: '5', thumbnail: '', caption: 'The framework that changed my content', views: 44000, likes: 3100, comments: 124, shares: 340, reach: 38000, engagementRate: 4.1, hookType: 'Framework', postedAt: '15 days ago' },
];
