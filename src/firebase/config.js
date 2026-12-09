// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCnNsFs0aKcyCzvr0QU1866QWAuYtlpDOs",
  authDomain: "antotronik-3e8b8.firebaseapp.com",
  projectId: "antotronik-3e8b8",
  storageBucket: "antotronik-3e8b8.firebasestorage.app",
  messagingSenderId: "1909929867",
  appId: "1:1909929867:web:44ed41f83042513605e18e",
  measurementId: "G-CGHB3BPD9Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);