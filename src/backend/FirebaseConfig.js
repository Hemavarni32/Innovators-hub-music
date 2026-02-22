// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAc8Jp5-ZPEecmqknPyhF5lw2h2thh3XjM",
  authDomain: "innovators-hub-music-e37e5.firebaseapp.com",
  projectId: "innovators-hub-music-e37e5",
  storageBucket: "innovators-hub-music-e37e5.firebasestorage.app",
  messagingSenderId: "870233994110",
  appId: "1:870233994110:web:2c9ba389252f5809f0392f",
  measurementId: "G-FMPD619T8L"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export const __AUTH=getAuth(firebaseApp)
export const __DB=getFirestore(firebaseApp)
// const analytics = getAnalytics(app);