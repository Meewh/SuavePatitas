import { create } from "zustand"

interface MoviesStore {
  isRecommendModalOpen: boolean
  openRecommendModal: () => void
  closeRecommendModal: () => void
}

export const useMoviesStore = create<MoviesStore>((set) => ({
  isRecommendModalOpen: false,
  openRecommendModal: () => set({ isRecommendModalOpen: true }),
  closeRecommendModal: () => set({ isRecommendModalOpen: false }),
}))
