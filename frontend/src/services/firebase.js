// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBCM5jJKey0I8C3sDAvFpINzgPDPiODuJs",
    authDomain: "lost-and-finds.firebaseapp.com",
    projectId: "lost-and-finds",
    storageBucket: "lost-and-finds.firebasestorage.app",
    messagingSenderId: "184473081578",
    appId: "1:184473081578:web:d9a2289e166c0e2d25a993"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Sign in with Google Popup
export const signInWithGoogle = async () => {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        return result.user;
    } catch (error) {
        console.error("Firebase Google Sign-In Error:", error);
        throw error;
    }
};

// Sign out
export const logOut = async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error("Firebase Sign-Out Error:", error);
        throw error;
    }
};

export { auth };
