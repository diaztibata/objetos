import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCBCZUJ5YPfuP35A9ieQS-3E68EubKLdUk",
  authDomain: "tecnologias-67f64.firebaseapp.com",
  projectId: "tecnologias-67f64",
  storageBucket: "tecnologias-67f64.firebasestorage.app",
  messagingSenderId: "84015135389",
  appId: "1:84015135389:web:244db5508a5321f57cf274"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app); // ✅ ¡Esto es necesario!

export { auth, db };