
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
    app: FirebaseApp | null;
    auth: Auth | null;
    firestore: Firestore | null;
  }>({ app: null, auth: null, firestore: null });

  useEffect(() => {
    // Initialize Firebase on the client after the component has mounted.
    const { firebaseApp, auth, firestore } = initializeFirebase();
    setFirebaseInstances({ app: firebaseApp, auth, firestore });
  }, []);

  return (
    <FirebaseProvider app={firebaseInstances.app} auth={firebaseInstances.auth} firestore={firebaseInstances.firestore}>
      {children}
    </FirebaseProvider>
  );
}
