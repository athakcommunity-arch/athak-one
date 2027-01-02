import { db } from "./firebase.js";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// Create or update student profile
export async function createStudentProfile(user, extraData = {}) {
  if (!user || !user.uid) {
    throw new Error("Student login required.");
  }

  const studentRef = doc(db, "students", user.uid);
  const studentSnap = await getDoc(studentRef);

  const profileData = {
    uid: user.uid,
    name: extraData.name || user.displayName || "",
    email: user.email || "",
    photoURL: user.photoURL || "",
    phone: extraData.phone || "",
    course: extraData.course || "",
    preferredLanguage: extraData.preferredLanguage || "Marathi",
    updatedAt: serverTimestamp()
  };

  if (!studentSnap.exists()) {
    profileData.createdAt = serverTimestamp();
  }

  await setDoc(studentRef, profileData, { merge: true });

  return profileData;
}

// Get student profile
export async function getStudentProfile(uid) {
  const studentRef = doc(db, "students", uid);
  const studentSnap = await getDoc(studentRef);

  if (studentSnap.exists()) {
    return studentSnap.data();
  }

  return null;
}

// Update student profile
export async function updateStudentProfile(uid, data) {
  const studentRef = doc(db, "students", uid);

  await setDoc(studentRef, {
    ...data,
    updatedAt: serverTimestamp()
  }, { merge: true });
}
