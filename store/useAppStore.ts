// store/useAppStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { TMDBItem } from '@/types/tmdb'

interface WatchProgress { id: number; progress: number; season?: number; episode?: number }

interface AppStore {
  watchlist: TMDBItem[]
  continueWatching: WatchProgress[]
  addToList: (item: TMDBItem) => void
  removeFromList: (id: number) => void
  isInList: (id: number) => boolean
  updateProgress: (id: number, progress: number) => void
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      watchlist: [],
      continueWatching: [],
      addToList: (item) => set(s => ({ watchlist: [...s.watchlist, item] })),
      removeFromList: (id) => set(s => ({ watchlist: s.watchlist.filter(i => i.id !== id) })),
      isInList: (id) => get().watchlist.some(i => i.id === id),
      updateProgress: (id, progress) => set(s => ({
        continueWatching: s.continueWatching.some(c => c.id === id)
          ? s.continueWatching.map(c => c.id === id ? { ...c, progress } : c)
          : [...s.continueWatching, { id, progress }]
      })),
    }),
    { name: 'streamy-storage' } // Sauvegarde dans le navigateur !
  )
)