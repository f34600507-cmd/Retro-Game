// Черновая инициализация Firebase + auth + firestore
// Требует установки firebase SDK и настройки .env (см .env.example)

import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { getFirestore, collection, addDoc, query, orderBy, limit, getDocs } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export const Firebase = {
  auth,
  db,

  async signInEmail(email: string, password: string) {
    return signInWithEmailAndPassword(auth, email, password);
  },

  async signUpEmail(email: string, password: string) {
    return createUserWithEmailAndPassword(auth, email, password);
  },

  async signOut() {
    return signOut(auth);
  },

  async submitScore(gameId: string, userId: string, nickname: string, score: number) {
    const col = collection(db, 'leaderboards', gameId, 'scores');
    return addDoc(col, {
      userId,
      nickname,
      score,
      createdAt: new Date().toISOString(),
    });
  },

  async fetchTopScores(gameId: string, limitCount = 20) {
    const col = collection(db, 'leaderboards', gameId, 'scores');
    const q = query(col, orderBy('score', 'desc'), limit(limitCount));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }
};

export default Firebase;