import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthStore {
  isAuthenticated: boolean;
  user: { email: string } | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,

      login: async (email: string, password: string) => {
        console.log('Login called with:', email, password);
        if (email === 'user@example.com' && password === 'password') {
          console.log('Login successful!');
          set({ isAuthenticated: true, user: { email } });
          return true;
        }
        console.log('Login failed!');
        return false;
      },

      logout: () => {
        console.log('Logout called');
        set({ isAuthenticated: false, user: null });
      },
    }),
    { name: 'auth-storage' }
  )
);