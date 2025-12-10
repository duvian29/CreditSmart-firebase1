import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAeXyrrKb0j-DSdn-Ws20xx4h6ps9CuVTc",
  authDomain: "creditsmart-756b1.firebaseapp.com",
  projectId: "creditsmart-756b1",
  storageBucket: "creditsmart-756b1.firebasestorage.app",
  messagingSenderId: "531212197170",
  appId: "1:531212197170:web:38201e0b49f5c3ebb04b2b"
};


const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);
