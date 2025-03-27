// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCkfRIyaHSF9AY09nJSOkb0AOv0D9kZNPg",
  authDomain: "kneadtoinvest-f63f7.firebaseapp.com",
  projectId: "kneadtoinvest-f63f7",
  storageBucket: "kneadtoinvest-f63f7.firebasestorage.app",
  messagingSenderId: "957056757455",
  appId: "1:957056757455:web:65e90ffba6312fd45251ba",
  measurementId: "G-QRVCXQ3GT6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
