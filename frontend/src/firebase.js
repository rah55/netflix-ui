// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB1A3BrUTSkvl_awaI68qh5ssQ6zqzAahU",
  authDomain: "netflix-a38bf.firebaseapp.com",
  projectId: "netflix-a38bf",
  storageBucket: "netflix-a38bf.firebasestorage.app",
  messagingSenderId: "277357689963",
  appId: "1:277357689963:web:9505e88c5240fe0988452e",
  measurementId: "G-4Z1EKB5YGJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);