import { create } from 'zustand'

const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
const noWebgl = (() => {
  try {
    const c = document.createElement('canvas')
    return !(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))
  } catch { return true }
})()

export const useAppStore = create((set) => ({
  view: 'island', // island | classroom
  selectedTopicId: null,
  reducedMotion: reduced,
  panelOpen: true,
  contentMode: (reduced || noWebgl) ? '2d' : '3d', // 2d | 3d
  selectTopic: (id) => set({ selectedTopicId: id, view: 'classroom', panelOpen: true }),
  backToIsland: () => set({ view: 'island' }),
  togglePanel: () => set((s) => ({ panelOpen: !s.panelOpen })),
  setReducedMotion: (v) => set({ reducedMotion: v }),
  setContentMode: (m) => set({ contentMode: m }),
}))
