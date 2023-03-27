// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDtkojMZheFMT9ewcuwEoAZ6Z2u5lyga6Q",
    authDomain: "studify-3f218.firebaseapp.com",
    projectId: "studify-3f218",
    storageBucket: "studify-3f218.appspot.com",
    messagingSenderId: "1079382882849",
    appId: "1:1079382882849:web:107c62f7df2546d8378160",
    measurementId: "G-GV21C0C5Y4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth()
export const db = getFirestore(app)
export const storage = getStorage(app);

