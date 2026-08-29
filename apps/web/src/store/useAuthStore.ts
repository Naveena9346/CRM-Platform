import { create } from 'zustand';
import { UserRole } from '@crm/shared';

interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  department?: string;
}

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: UserProfile, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('crm_user') || 'null') : null,
  token: typeof window !== 'undefined' ? localStorage.getItem('crm_token') : null,
  isAuthenticated: typeof window !== 'undefined' ? !!localStorage.getItem('crm_token') : false,

  setAuth: (user, token) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('crm_user', JSON.stringify(user));
      localStorage.setItem('crm_token', token);
    }
    set({ user, token, isAuthenticated: true });
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('crm_user');
      localStorage.removeItem('crm_token');
    }
    set({ user: null, token: null, isAuthenticated: false });
  },
}));
