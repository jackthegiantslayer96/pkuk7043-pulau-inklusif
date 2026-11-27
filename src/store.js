import { create } from 'zustand'

export const useAppStore = create((set) => ({
  view: 'island', // island | classroom
  selectedTopicId: null,
  reducedMotion: window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false,
  panelOpen: true,
  selectTopic: (id) => set({ selectedTopicId: id, view: 'classroom', panelOpen: true }),
  backToIsland: () => set({ view: 'island' }),
  togglePanel: () => set((s) => ({ panelOpen: !s.panelOpen })),
  setReducedMotion: (v) => set({ reducedMotion: v }),
}))
