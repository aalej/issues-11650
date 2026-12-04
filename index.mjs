import { initializeApp as initializeAdminApp } from "firebase-admin/app";
import { getAuth as getAdminAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  connectAuthEmulator,
  signInWithCustomToken,
} from "firebase/auth";
import {
  getStorage,
  connectStorageEmulator,
  ref,
  uploadBytes,
} from "firebase/storage";

const PROJECT_ID = "demo-project";
const PIPE_UID = "auth0|0000000000000000000000aa";

process.env.FIREBASE_AUTH_EMULATOR_HOST = "127.0.0.1:9099";
process.env.FIRESTORE_EMULATOR_HOST = "127.0.0.1:8080";

const adminApp = initializeAdminApp({ projectId: PROJECT_ID });
const db = getFirestore(adminApp);
await db.doc(`users/${PIPE_UID}`).set({ active: true });

const customToken = await getAdminAuth(adminApp).createCustomToken(PIPE_UID);

const clientApp = initializeApp({
  apiKey: "fake-api-key",
  projectId: PROJECT_ID,
  storageBucket: `${PROJECT_ID}.appspot.com`,
});

const auth = getAuth(clientApp);
connectAuthEmulator(auth, "http://127.0.0.1:9099");
await signInWithCustomToken(auth, customToken);

const storage = getStorage(clientApp);
connectStorageEmulator(storage, "127.0.0.1", 9199);

const fileRef = ref(storage, `${PIPE_UID}/file.txt`);
console.log(`-- uploading ${fileRef.fullPath}`);

const timeout = new Promise((_, reject) =>
  setTimeout(() => reject(new Error("--- upload timed out after 5s(reproduced \"upload never finishes\" report)")), 5000)
);

// since the upload never finishes, just time out
await Promise.race([
  uploadBytes(fileRef, new TextEncoder().encode("hello")),
  timeout,
]);

console.log("--- upload complete");
