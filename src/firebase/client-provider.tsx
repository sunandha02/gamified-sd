// src/firebase/client-provider.tsx
'use client';

import { ReactNode, useState, useEffect } from 'react';
import { FirebaseApp } from 'firebase/app';
import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import { initializeFirebase } from './index';
import { FirebaseProvider } from './provider';

// This component ensures Firebase is initialized only on the client side.
export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const [firebaseInstances, setFirebaseInstances] = useState<{
    firebaseApp: FirebaseApp | null;
    auth: Auth | null;
    firestore: Firestore | null;
  }>({ firebaseApp: null, auth: null, firestore: null });

  useEffect(() => {
    // Initialize Firebase on the client after the component has mounted.
    const { firebaseApp, auth, firestore } = initializeFirebase();
    setFirebaseInstances({ firebaseApp, auth, firestore });
  }, []);

  return (
    <FirebaseProvider app={firebaseInstances.firebaseApp} auth={firebaseInstances.auth} firestore={firebaseInstances.firestore}>
      {children}
    </FirebaseProvider>
  );
}
