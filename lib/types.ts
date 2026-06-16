export type AgentStatus = 'idle' | 'working' | 'active';

export interface Agent {
  id: string;
  name: string;
  emoji: string;
  color: string;
  colorClass: string;
  description: string;
  status: AgentStatus;
  lastAction?: string;
  lastActionTime?: string;
}

export interface InstagramStats {
  followers: number;
  followersChange: number;
  avgReach: number;
  engagementRate: number;
  totalPosts: number;
  reelsPlays: number;
  profileVisits: number;
  bestHookStyle: string;
}

export interface Competitor {
  handle: string;
  followers: number;
  engagementRate: number;
  avgViews: number;
  score: number;
  color: string;
}

export interface ScoutPost {
  id: string;
  platform: 'instagram' | 'tiktok' | 'youtube';
  url: string;
  handle: string;
  views: number;
  likes: number;
  hook: string;
  summary: string;
  idea: string;
  script?: string;
  thumbnail?: string;
  fetchedAt: string;
}

export interface ContentPlan {
  date: string;
  bestPostTime: string;
  hook: string;
  script: string;
  idea: string;
  status: 'draft' | 'approved' | 'posted';
}

export interface DMItem {
  id: string;
  from: string;
  message: string;
  intent: 'hot-lead' | 'question' | 'spam' | 'collab';
  draftReply: string;
  status: 'pending' | 'approved' | 'sent' | 'dismissed';
  receivedAt: string;
}

export interface TelegramMessage {
  id: string;
  agent: string;
  agentEmoji: string;
  agentColor: string;
  message: string;
  action?: string;
  timestamp: string;
}

export interface VideoPerformance {
  id: string;
  thumbnail: string;
  caption: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  reach: number;
  engagementRate: number;
  hookType: string;
  postedAt: string;
}
