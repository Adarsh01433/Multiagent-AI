// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "agent-ai-ef660.firebaseapp.com",
  projectId: "agent-ai-ef660",
  storageBucket: "agent-ai-ef660.firebasestorage.app",
  messagingSenderId: "533556264667",
  appId: "1:533556264667:web:38f450223d714c38bf96fe",
  measurementId: "G-74TML6S1YP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);

 export const googleProvider = new GoogleAuthProvider();