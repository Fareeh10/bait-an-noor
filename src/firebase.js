// Imports the core function that initializes Firebase app
import { initializeApp } from "firebase/app";

// Imports the function to initialize Firebase Authentication (login, signup, sessions)
import { getAuth } from "firebase/auth";

// Imports the function to initialize Cloud Storage (for uploading/downloading files like images or PDFs)
// import { getStorage } from "firebase/storage";

// Imports the function to initialize Cloud Firestore (your NoSQL document database)
import { getFirestore } from "firebase/firestore";

// Configuration object that tells the Firebase SDK which project to connect to
// (Note: measurementId is optional in Firebase JS SDK v7.20.0+ and is only used for Analytics)
const firebaseConfig = {
  apiKey: "AIzaSyBXnKRYTkg4gGhpL5KmJTXGG41W_HiNLlc",             // Client identifier key for Firebase APIs
  authDomain: "bait-an-noor.firebaseapp.com",                     // Domain used for Firebase Authentication redirects/popups
  projectId: "bait-an-noor",                                      // Unique ID of your Firebase project
  storageBucket: "bait-an-noor.firebasestorage.app",              // Default Cloud Storage bucket for files
  messagingSenderId: "373174154760",                              // Sender ID used for Firebase Cloud Messaging (push notifications)
  appId: "1:373174154760:web:ce5b06c39ca41a9e68c3bd",             // Unique identifier for this specific web app
  measurementId: "G-B2XZT3X5KK",                                  // Google Analytics measurement ID
};

// Creates and initializes the main Firebase app instance using the config above
const app = initializeApp(firebaseConfig);

// Initializes Firestore and exports it so other files can read/write database data
export const db = getFirestore(app);

// Initializes Auth and exports it so other files can manage user sign-in/sign-out
export const auth = getAuth(app);

// Initializes Storage and exports it so other files can upload/fetch stored files
// export const storage = getStorage(app);