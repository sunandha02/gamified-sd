
'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from 'firebase/auth';

interface UserState {
  user: User | null;
  role: 'student' | 'lecturer' | null;
  setUser: (user: User | null) => void;
  setRole: (role: 'student' | 'lecturer') => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      role: null,
      setUser: (user) => set({ user }),
      setRole: (role) => set({ role }),
      logout: () => set({ user: null, role: null }),
    }),
    {
      name: 'user-storage', // name of the item in storage (must be unique)
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const { state } = JSON.parse(str);
          return {
            state: {
              ...state,
              // We don't persist the user object itself, just role.
              // The user object comes from the onAuthStateChanged listener.
              user: null, 
            },
          };
        },
        setItem: (name, newValue) => {
          // Don't persist the user object
          const { state } = newValue;
          const { user, ...rest } = state;
          localStorage.setItem(name, JSON.stringify({ state: rest }));
        },
        removeItem: (name) => localStorage.removeItem(name),
      }
    }
  )
);
