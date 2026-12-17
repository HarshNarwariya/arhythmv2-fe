import { create } from "zustand";

import { likedSongsApi } from "@/features/liked-songs/api/liked-songs-api";
import { getApiErrorMessage } from "@/lib/api-error";
import { notifyApiError } from "@/lib/notify";
import { getAccessTokenSnapshot, subscribeToAuthStore } from "@/hooks/useStoredUser";

type LikedSongsState = {
  likedIds: Set<number>;
  hydrated: boolean;
  libraryRevision: number;
  hydrate: () => Promise<void>;
  reset: () => void;
  isLiked: (songId: number) => boolean;
  toggleLike: (songId: number) => Promise<void>;
};

export const useLikedSongsStore = create<LikedSongsState>((set, get) => ({
  likedIds: new Set(),
  hydrated: false,
  libraryRevision: 0,

  reset: () => set({ likedIds: new Set(), hydrated: false, libraryRevision: 0 }),

  hydrate: async () => {
    try {
      const { data } = await likedSongsApi.getLikedSongIds();
      set({ likedIds: new Set(data.song_ids), hydrated: true });
    } catch {
      set({ likedIds: new Set(), hydrated: true });
    }
  },

  isLiked: (songId) => get().likedIds.has(songId),

  toggleLike: async (songId) => {
    const liked = get().likedIds.has(songId);
    const optimistic = new Set(get().likedIds);
    if (liked) {
      optimistic.delete(songId);
    } else {
      optimistic.add(songId);
    }
    set({ likedIds: optimistic });

    try {
      if (liked) {
        await likedSongsApi.unlikeSong(songId);
      } else {
        await likedSongsApi.likeSong(songId);
      }
      set((state) => ({ libraryRevision: state.libraryRevision + 1 }));
    } catch (error: unknown) {
      const rollback = new Set(get().likedIds);
      if (liked) {
        rollback.add(songId);
      } else {
        rollback.delete(songId);
      }
      set({ likedIds: rollback });
      notifyApiError(error, getApiErrorMessage(error, "Could not update liked songs"));
    }
  },
}));

subscribeToAuthStore(() => {
  const store = useLikedSongsStore.getState();
  store.reset();
  if (getAccessTokenSnapshot()) {
    void store.hydrate();
  }
});