import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  loading: false,
  loginStart: () => set({ loading: true }),
  loginSuccess: (user) => set({ user, isAuthenticated: true, loading: false }),
  loginFailure: () => set({ loading: false }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
