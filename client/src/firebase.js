import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-479e8.firebaseapp.com",
  projectId: "interviewiq-479e8",
  storageBucket: "interviewiq-479e8.firebasestorage.app",
  messagingSenderId: "874037805255",
  appId: "1:874037805255:web:2fd7a5f9ff60bc2fe8bee2",
  measurementId: "G-40JEDPCQKZ"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export {
  auth,
  provider
};