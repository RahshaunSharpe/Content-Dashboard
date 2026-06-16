'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface IGProfile {
  id: string;
  username: string;
  account_type?: string;
  media_count?: number;
}

export interface IGMedia {
  id: string;
  caption?: string;
  media_type: string;
  thumbnail_url?: string;
  media_url?: string;
  permalink: string;
  timestamp: string;
  like_count?: number;
  comments_count?: number;
}

interface IGState {
  token: string | null;
  profile: IGProfile | null;
  media: IGMedia[];
  connected: boolean;
  loading: boolean;
  error: string | null;
  followers: number | null;
  analyticsNote: string | null;
  connect: (token: string) => Promise<boolean>;
  loadViaAyrshare: () => Promise<boolean>;
  refresh: () => Promise<void>;
  disconnect: () => void;
}

export const useInstagram = create<IGState>()(
  persist(
    (set, get) => ({
      token: null,
      profile: null,
      media: [],
      connected: false,
      loading: false,
      error: null,
      followers: null,
      analyticsNote: null,

      loadViaAyrshare: async () => {
        set({ loading: true, error: null });
        try {
          const res = await fetch('/api/ayrshare');
          const data = await res.json();
          if (data.connected) {
            set({
              connected: true,
              profile: data.profile,
              followers: data.analytics?.followers ?? null,
              analyticsNote: data.analyticsNote ?? null,
              media: data.media || [],
              loading: false,
              error: null,
            });
            return true;
          }
          set({ loading: false, error: data.error || 'Not connected via Ayrshare yet.' });
          return false;
        } catch {
          set({ loading: false, error: 'Could not reach the server.' });
          return false;
        }
      },

      connect: async (token: string) => {
        set({ loading: true, error: null });
        try {
          const res = await fetch(`/api/instagram?token=${encodeURIComponent(token.trim())}`);
          const data = await res.json();
          if (!res.ok || data.connected === false || data.error) {
            set({ loading: false, error: data.error || 'Could not verify that token. Double-check it and try again.' });
            return false;
          }
          set({
            token: token.trim(),
            profile: data.profile,
            media: data.media || [],
            connected: true,
            loading: false,
            error: null,
          });
          return true;
        } catch {
          set({ loading: false, error: 'Network error reaching Instagram. Try again.' });
          return false;
        }
      },

      refresh: async () => {
        const { token } = get();
        if (!token) return;
        set({ loading: true });
        try {
          const res = await fetch(`/api/instagram?token=${encodeURIComponent(token)}`);
          const data = await res.json();
          if (data.connected !== false && !data.error) {
            set({ profile: data.profile, media: data.media || [], loading: false });
          } else {
            set({ loading: false });
          }
        } catch {
          set({ loading: false });
        }
      },

      disconnect: () => set({ token: null, profile: null, media: [], connected: false, error: null }),
    }),
    { name: 'ig-connection' }
  )
);
