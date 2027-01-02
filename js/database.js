
import { db } from "./firebase.js";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

export async function createStudentProfile(user, extraData = {}) {
  if (!user?.uid) {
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

export async function getStudentProfile(uid) {
  if (!uid) throw new Error("Student ID missing.");

  const studentRef = doc(db, "students", uid);
  const studentSnap = await getDoc(studentRef);

  return studentSnap.exists() ? studentSnap.data() : null;
}

export async function updateStudentProfile(uid, data) {
  if (!uid) throw new Error("Student ID missing.");

  const allowedData = {
    name: String(data.name || "").trim(),
    phone: String(data.phone || "").trim(),
    course: String(data.course || "").trim(),
    preferredLanguage: String(data.preferredLanguage || "Marathi")
  };

  if (allowedData.name.length < 2) {
    throw new Error("Please enter your full name.");
  }

  await setDoc(
    doc(db, "students", uid),
    {
      ...allowedData,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );

  return allowedData;
}
