
import {
  auth,
  googleProvider,
  db
} from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

async function ensureStudentProfile(user, name = "") {
  const studentRef = doc(db, "students", user.uid);
  const studentSnap = await getDoc(studentRef);

  if (!studentSnap.exists()) {
    await setDoc(studentRef, {
      uid: user.uid,
      name: name || user.displayName || "",
      email: user.email || "",
      photoURL: user.photoURL || "",
      phone: "",
      course: "",
      preferredLanguage: "Marathi",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  }
}

export async function registerUser(name, email, password) {
  const cleanName = name.trim();

  const result = await createUserWithEmailAndPassword(
    auth,
    email.trim(),
    password
  );

  await updateProfile(result.user, {
    displayName: cleanName
  });

  await ensureStudentProfile(result.user, cleanName);

  return result.user;
}

export async function loginUser(email, password) {
  const result = await signInWithEmailAndPassword(
    auth,
    email.trim(),
    password
  );

  await ensureStudentProfile(result.user);
  return result.user;
}

export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  await ensureStudentProfile(result.user);
  return result.user;
}

export async function logoutUser() {
  await signOut(auth);
}

export { auth };
