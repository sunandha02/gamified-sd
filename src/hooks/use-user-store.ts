
'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserState {
  name: string | null;
  role: 'student' | 'lecturer' | null;
  setName: (name: string) => void;
  setRole: (role: 'student' | 'lecturer') => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      name: null,
      role: null,
      setName: (name) => set({ name }),
      setRole: (role) => set({ role }),
      logout: () => set({ name: null, role: null }),
    }),
    {
      name: 'user-storage', // name of the item in storage (must be unique)
    }
  )
);
