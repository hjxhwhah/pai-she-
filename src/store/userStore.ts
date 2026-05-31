import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// 免费版限制（PRD 16.1）
export const FREE_LIMITS = {
  maxProjects: 3,
  maxShotsPerProject: 10,
}

interface UserState {
  isMember: boolean
  aiPoints: number
  adminMode: boolean // 内容后台开关

  upgrade: () => void
  downgrade: () => void
  consumePoints: (n: number) => boolean
  addPoints: (n: number) => void
  toggleAdmin: (v?: boolean) => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      isMember: false,
      aiPoints: 20, // 新用户赠送点数
      adminMode: false,

      upgrade: () => set({ isMember: true }),
      downgrade: () => set({ isMember: false }),

      consumePoints: (n) => {
        if (get().isMember) return true // 会员不消耗
        if (get().aiPoints < n) return false
        set((s) => ({ aiPoints: s.aiPoints - n }))
        return true
      },
      addPoints: (n) => set((s) => ({ aiPoints: s.aiPoints + n })),

      toggleAdmin: (v) =>
        set((s) => ({ adminMode: v ?? !s.adminMode })),
    }),
    { name: 'hw-user' }
  )
)
