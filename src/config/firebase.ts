import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBUmYbVoML8ReM4-EOkN1PoGbE8egfZgKc",
  authDomain: "admint-8919a.firebaseapp.com",
  projectId: "admint-8919a",
  storageBucket: "admint-8919a.firebasestorage.app",
  messagingSenderId: "943345992505",
  appId: "1:943345992505:web:4caa72caf6f6c0ffe65ee8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;