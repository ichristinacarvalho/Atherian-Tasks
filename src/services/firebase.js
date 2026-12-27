import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAv4AzEZsfN-JJ6t6GNmWw0znoXSb_mFAQ",
    authDomain: "atheriantasks.firebaseapp.com",
    projectId: "atheriantasks",
    storageBucket: "atheriantasks.firebasestorage.app",
    messagingSenderId: "894785172692",
    appId: "1:894785172692:web:c6ffb1df4c1f4c04cd3741",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();