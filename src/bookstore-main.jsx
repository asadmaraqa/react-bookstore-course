import React from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline } from '@mui/material';
import Bookstore from './Bookstore.jsx';
import { connectFirebaseBooks, localBooks } from './bookstore-api.js';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_BOOKSTORE_API_KEY,
  appId: import.meta.env.VITE_BOOKSTORE_APP_ID,
  projectId: import.meta.env.VITE_BOOKSTORE_PROJECT_ID,
  databaseURL: import.meta.env.VITE_BOOKSTORE_DATABASE_URL,
};
const usesFirebase = Boolean(firebaseConfig.apiKey && firebaseConfig.appId && firebaseConfig.databaseURL);

async function startLibrary() {
  if (!usesFirebase) return localBooks(localStorage);
  const [{ getApps, initializeApp }, { getAuth, signInAnonymously }] = await Promise.all([
    import('firebase/app'),
    import('firebase/auth'),
  ]);
  const app = getApps()[0] ?? initializeApp(firebaseConfig);
  const auth = getAuth(app);
  await auth.authStateReady();
  const user = auth.currentUser ?? (await signInAnonymously(auth)).user;
  return connectFirebaseBooks({ origin: firebaseConfig.databaseURL, user });
}

createRoot(document.getElementById('root')).render(
  <><CssBaseline /><Bookstore startLibrary={startLibrary} usesFirebase={usesFirebase} /></>,
);
