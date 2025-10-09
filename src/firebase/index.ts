'use client';

import { FirebaseApp, initializeApp } from 'firebase/app';
import { Auth, getAuth, connectAuthEmulator } from 'firebase/auth';
import { Firestore, getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { firebaseConfig } from './config';

// The singleton instances for the app
let firebaseApp: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

/**
 * Initializes the Firebase app and services, and connects to emulators if in development.
 * This function is idempotent, so it can be called multiple times without re-initializing.
 */
export function initializeFirebase() {
  if (!firebaseApp) {
    firebaseApp = initializeApp(firebaseConfig);
    auth = getAuth(firebaseApp);
    firestore = getFirestore(firebaseApp);

    // In a real development environment, you would connect to emulators here.
    // However, for this environment, we'll use the production services.
    // if (process.env.NODE_ENV === 'development') {
    //   connectAuthEmulator(auth, 'http://localhost:9099');
    //   connectFirestoreEmulator(firestore, 'localhost', 8080);
    // }
  }

  return { firebaseApp, auth, firestore };
}

export * from './provider';
export * from './auth/use-user';
