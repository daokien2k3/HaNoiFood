import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCag37OHxACLOxQaORmxky3nPyH5BZMPW4",
    authDomain: "deliveryfood-aa64e.firebaseapp.com",
    projectId: "deliveryfood-aa64e",
    storageBucket: "deliveryfood-aa64e.firebasestorage.app",
    messagingSenderId: "164939021539",
    appId: "1:164939021539:web:cf095c5351da7fecfe59d6",
    measurementId: "G-DBMVCPYTK8"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
