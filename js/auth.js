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

// REGISTER
export async function registerUser(name, email, password) {
  const result = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await updateProfile(result.user, {
    displayName: name
  });

  await setDoc(doc(db, "students", result.user.uid), {
    uid: result.user.uid,
    name: name,
    email: email,
    phone: "",
    course: "",
    preferredLanguage: "Marathi",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });

  return result.user;
}

// LOGIN
export async function loginUser(email, password) {
  const result = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  return result.user;
}

// GOOGLE LOGIN
export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;

  const studentRef = doc(db, "students", user.uid);
  const studentSnap = await getDoc(studentRef);

  if (!studentSnap.exists()) {
    await setDoc(studentRef, {
      uid: user.uid,
      name: user.displayName || "",
      email: user.email || "",
      phone: "",
      course: "",
      preferredLanguage: "Marathi",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  }

  return user;
}

// LOGOUT
export async function logoutUser() {
  await signOut(auth);
}

export { auth };
