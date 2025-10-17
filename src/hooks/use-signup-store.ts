
'use client';

import { create } from 'zustand';

interface SignupFormData {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  role?: "student" | "lecturer";
  address: string;
  city: string;
  country: string;
  email: string;
  otp: string;
}

interface SignupState {
  formData: SignupFormData;
  setData: (data: Partial<SignupFormData>) => void;
  reset: () => void;
}

const initialState: SignupFormData = {
  firstName: '',
  lastName: '',
  phoneNumber: '',
  role: undefined,
  address: '',
  city: '',
  country: '',
  email: '',
  otp: '',
};

export const useSignupStore = create<SignupState>()(
    (set) => ({
      formData: initialState,
      setData: (data) => set((state) => ({
        formData: { ...state.formData, ...data }
      })),
      reset: () => set({ formData: initialState }),
    })
);
