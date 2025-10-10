'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserState {
  name: string | null;
  setName: (name: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      name: null,
      setName: (name) => set({ name }),
      logout: () => set({ name: null }),
    }),
    {
      name: 'user-storage', // name of the item in storage (must be unique)
    }
  )
);
