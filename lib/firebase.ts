// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCBelvDwlT3QoKy7euLZ6zTNKZSWu5JlhI",
  authDomain: "career-advisor-e7967.firebaseapp.com",
  projectId: "career-advisor-e7967",
  storageBucket: "career-advisor-e7967.firebasestorage.app",
  messagingSenderId: "856002931897",
  appId: "1:856002931897:web:6d97456416859abb10bf68",
  measurementId: "G-00E2VZPJQF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);