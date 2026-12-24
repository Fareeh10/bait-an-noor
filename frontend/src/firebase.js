// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBXnKRYTkg4gGhpL5KmJTXGG41W_HiNLlc",
  authDomain: "bait-an-noor.firebaseapp.com",
  projectId: "bait-an-noor",
  storageBucket: "bait-an-noor.firebasestorage.app",
  messagingSenderId: "373174154760",
  appId: "1:373174154760:web:ce5b06c39ca41a9e68c3bd",
  measurementId: "G-B2XZT3X5KK",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);