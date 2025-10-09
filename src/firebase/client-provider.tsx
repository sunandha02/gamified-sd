// src/firebase/client-provider.tsx
'use client';

import { ReactNode } from 'react';
import { FirebaseProvider } from './provider';

// This component is not strictly necessary for basic functionality,
// but it's good practice to have a separate client provider if you
// need to do more complex client-side initialization in the future.
export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  return <FirebaseProvider>{children}</FirebaseProvider>;
}
