// User Store - Manages user auth state

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthState } from '@/types/user';

interface UserStore extends AuthState {
    // Actions
    setUser: (user: User, token: string) => void;
    updateUser: (updates: Partial<User>) => void;
    logout: () => void;
    setLoading: (loading: boolean) => void;
}

export const useUserStore = create<UserStore>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            token: null,

            setUser: (user, token) =>
                set({
                    user,
                    token,
                    isAuthenticated: true,
                    isLoading: false,
                }),

            updateUser: (updates) =>
                set((state) => ({
                    user: state.user ? { ...state.user, ...updates } : null,
                })),

            logout: () =>
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                }),

            setLoading: (loading) => set({ isLoading: loading }),
        }),
        {
            name: 'bhura-user-storage',
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);
