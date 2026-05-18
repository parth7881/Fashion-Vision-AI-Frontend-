import { create } from 'zustand'

export type Gender = 'male' | 'female'

interface MirrorStoreState {
  isSessionActive: boolean
  isCameraActive: boolean
  selectedGender: Gender | null
  selectedCategory: string | null

  initializeSession: () => void
  pauseCamera: () => void
  resumeCamera: () => void
  setGender: (gender: Gender) => void
  setCategory: (category: string) => void
  resetSession: () => void
}

export const useMirrorStore = create<MirrorStoreState>((set) => ({
  isSessionActive: false,
  isCameraActive: false,
  selectedGender: null,
  selectedCategory: null,

  initializeSession: () => set({ isSessionActive: true, isCameraActive: true }),
  pauseCamera: () => set({ isCameraActive: false }),
  resumeCamera: () => set({ isCameraActive: true }),
  setGender: (gender) => set({ selectedGender: gender }),
  setCategory: (category) => set({ selectedCategory: category }),
  resetSession: () => set({ selectedGender: null, selectedCategory: null }),
}))
