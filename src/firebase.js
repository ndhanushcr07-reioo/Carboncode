import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD915iaA7kth-C6rEqPQCU3hgC-if2nTD0",
  authDomain: "carbon-code-ec924.firebaseapp.com",
  projectId: "carbon-code-ec924",
  storageBucket: "carbon-code-ec924.firebasestorage.app",
  messagingSenderId: "582213826123",
  appId: "1:582213826123:web:f6fb0fc0a6acf55b433fce",
  measurementId: "G-609J18BECR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
export const db = getFirestore(app);
