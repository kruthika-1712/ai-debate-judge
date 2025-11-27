import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDF-qqxRbOBUnctczJgA_yAYFD4no39-Go",
  authDomain: "ai-debate-judge.firebaseapp.com",
  projectId: "ai-debate-judge",
  storageBucket: "ai-debate-judge.firebasestorage.app",
  messagingSenderId: "962091359000",
  appId: "1:962091359000:web:7e1b41d571ec677601dc6d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;