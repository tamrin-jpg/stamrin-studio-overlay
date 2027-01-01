import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc, onSnapshot } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyApd2KDpIRmGNNY7Crmo1tMxvAa7GDX1Hg',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'overlay-obs-by-tam.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'overlay-obs-by-tam',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'overlay-obs-by-tam.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '769913963883',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:769913963883:web:c5fe03b029bd2a60faf82e'
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

let db = null;
if (isFirebaseConfigured) {
  try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
  } catch (err) {
    console.warn('Firebase init skipped:', err.message);
  }
}

export async function saveCloudState(roomId, data) {
  if (!db) return false;
  try {
    await setDoc(doc(db, 'tamrin_overlay', roomId), {
      ...data,
      updatedAt: new Date().toISOString()
    }, { merge: true });
    return true;
  } catch (err) {
    console.warn('Gagal simpan ke Firebase:', err.message);
    return false;
  }
}

export function subscribeCloudState(roomId, callback) {
  if (!db) return () => {};
  return onSnapshot(doc(db, 'tamrin_overlay', roomId), (snap) => {
    if (snap.exists()) {
      callback(snap.data());
    }
  });
}
