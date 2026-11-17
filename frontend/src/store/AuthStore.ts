import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type AuthStore = {
    userId: string | null
    setUserId: (id: string) => void
    clear: () => void
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set) => ({
            userId: null,
            setUserId: (id) => set({ userId: id }),
            clear: () => set({ userId: null }),
        }),
        {
            name: 'auth-storage',
        },
    ),
)