

// firebase.js

// Import Firebase core services
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  RecaptchaVerifier,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";   // ✅ Firestore
import { getStorage } from "firebase/storage";       // ✅ Storage
import { getAnalytics } from "firebase/analytics";   // ✅ Analytics


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBiveVO8yDng4n44pA8Shnh_Vsk742oOYc",
  authDomain: "queriesfreak.firebaseapp.com",
  projectId: "queriesfreak",
  storageBucket: "queriesfreak.firebasestorage.app",
  messagingSenderId: "8683774203",
  appId: "1:8683774203:web:f1fa1f1fd992da7f1fd05e",
  measurementId: "G-RNX2YZJ67G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ Core services
const auth = getAuth(app);
const db = getFirestore(app);       // Firestore instance
const storage = getStorage(app);    // Storage instance

// ✅ Providers
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();
facebookProvider.setCustomParameters({ display: "popup" });

// ✅ reCAPTCHA setup
const setupRecaptcha = (elementId) => {
  window.recaptchaVerifier = new RecaptchaVerifier(
    elementId,
    {
      size: "invisible",
      callback: (response) => {
        console.log("Recaptcha resolved:", response);
      },
    },
    auth
  );
};

// ✅ Export everything
export {
  app,
  analytics,
  auth,
  db,
  storage,
  googleProvider,
  facebookProvider,
  setupRecaptcha,
};




































































