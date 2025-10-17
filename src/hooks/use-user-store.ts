
'use client';

import { create } from 'zustand';
import { User } from 'firebase/auth';
import { persist } from 'zustand/middleware';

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
      name: 'user-storage-v2', // New key to clear old storage
    }
  )
);
