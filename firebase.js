import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyATG0aRsPGsZC4yJ-nwawZcZv4vqGFrI6w",
  authDomain: "mobile-chat-fb2a4.firebaseapp.com",
  projectId: "mobile-chat-fb2a4",
  storageBucket: "mobile-chat-fb2a4.firebasestorage.app",
  messagingSenderId: "175057179162",
  appId: "1:175057179162:web:0076a781d600d21541b7a3",
  measurementId: "G-PYX6SYZW5K"
};

const app =
  getApps().length === 0
    ? initializeApp(firebaseConfig)
    : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);