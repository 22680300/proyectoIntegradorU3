// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC-5thXYKVFKIaphdE7m9sjD60-KVq60RQ",
  authDomain: "crud-ee106.firebaseapp.com",
  projectId: "crud-ee106",
  storageBucket: "crud-ee106.firebasestorage.app",
  messagingSenderId: "500007124939",
  appId: "1:500007124939:web:91511112cb18bfc5e0804e",
  measurementId: "G-EN47DRMR61"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };