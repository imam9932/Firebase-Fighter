// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAZuUBT-A2a1jjCzgtVZ8qZmVSCsCXYlYE",
  authDomain: "fir-fighter-c1d6b.firebaseapp.com",
  projectId: "fir-fighter-c1d6b",
  storageBucket: "fir-fighter-c1d6b.firebasestorage.app",
  messagingSenderId: "795748658851",
  appId: "1:795748658851:web:c0ce3ce8efbccf016cd916"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);