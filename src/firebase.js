import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB43yEms_WnT09cj67gko4BMwSrs05N6dA",
  authDomain: "https://firebaseapp.com",
  projectId: "evoca-91dd4",
  storageBucket: "evoca-91dd4.firebasestorage.app",
  messagingSenderId: "458780895964",
  appId: "1:458780895964:web:8833d518e63b0036a9a219",
  measurementId: "G-SM678EM"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
