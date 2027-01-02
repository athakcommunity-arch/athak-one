import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBAq7COEggVqAP1IgYnvp-AzffJE6lx6vU",
  authDomain: "athak-one.firebaseapp.com",
  projectId: "athak-one",
  storageBucket: "athak-one.firebasestorage.app",
  messagingSenderId: "927217680386",
  appId: "1:927217680386:web:96ea14ca610f660c55a71b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account"
});

export default app;
