// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
//   apiKey: import.meta.env.VITE_API_KEY,
  apiKey: "AIzaSyAMVc6qZJ4euokenKNxj_ELHJlryctxekQ",
  authDomain: "test2026-ii-g2.firebaseapp.com",
  projectId: "test2026-ii-g2",
  storageBucket: "test2026-ii-g2.firebasestorage.app",
  messagingSenderId: "319747356485",
  appId: "1:319747356485:web:cd7e43f4fbe3aaf0c8f02c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);