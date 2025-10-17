
'use client';

import { create } from 'zustand';
import { User } from 'firebase/auth';

interface UserState {
  user: User | null;
  role: 'student' | 'lecturer' | null;
  setUser: (user: User | null) => void;
  setRole: (role: 'student' | 'lecturer') => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
    (set) => ({
      user: null,
      role: null,
      setUser: (user) => set({ user }),
      setRole: (role) => set({ role }),
      logout: () => set({ user: null, role: null }),
    })
);
