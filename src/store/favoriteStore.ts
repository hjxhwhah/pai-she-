import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface FavoriteState {
  templateIds: string[]
  techniqueIds: string[]

  toggleTemplate: (id: string) => void
  toggleTechnique: (id: string) => void
  isTemplateFav: (id: string) => boolean
  isTechniqueFav: (id: string) => boolean
}

export const useFavoriteStore = create<FavoriteState>()(
  persist(
    (set, get) => ({
      templateIds: [],
      techniqueIds: [],

      toggleTemplate: (id) =>
        set((s) => ({
          templateIds: s.templateIds.includes(id)
            ? s.templateIds.filter((x) => x !== id)
            : [id, ...s.templateIds],
        })),

      toggleTechnique: (id) =>
        set((s) => ({
          techniqueIds: s.techniqueIds.includes(id)
            ? s.techniqueIds.filter((x) => x !== id)
            : [id, ...s.techniqueIds],
        })),

      isTemplateFav: (id) => get().templateIds.includes(id),
      isTechniqueFav: (id) => get().techniqueIds.includes(id),
    }),
    { name: 'hw-favorites' }
  )
)
