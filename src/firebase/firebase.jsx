// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB9EeyomITMpHVE73G3gH3WkUyk5Jiy2NQ",
  authDomain: "dise-82a9f.firebaseapp.com",
  projectId: "dise-82a9f",
  storageBucket: "dise-82a9f.firebasestorage.app",
  messagingSenderId: "195998583558",
  appId: "1:195998583558:web:ab7f8d57c79b8bb37c6c87",
  measurementId: "G-VTCNC96NR9"
};

// Initialize Firebase
 const app = initializeApp(firebaseConfig);
 export const auth = getAuth(app);
 export const db = getFirestore(app);
const analytics = getAnalytics(app);