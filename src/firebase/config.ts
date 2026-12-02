import { getApp, getApps, initializeApp } from "firebase/app";
import {
  browserLocalPersistence,
  getAuth,
  setPersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBjdgO4SE1J9PJhapR1c1GjJ5QdbymHgIs",
  authDomain: "armory-19193.firebaseapp.com",
  databaseURL:
    "https://armory-19193-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "armory-19193",
  storageBucket: "armory-19193.firebasestorage.app",
  messagingSenderId: "389161873726",
  appId: "1:389161873726:web:4822d58dee704cb7e23c6f",
};

export const app =
  getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
if (typeof window !== "undefined") {
  void setPersistence(auth, browserLocalPersistence).catch((error) => {
    console.error("Could not configure Firebase Auth persistence:", error);
  });
}
export const db = getFirestore(app);
