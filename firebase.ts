
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Standard Firebase v9+ configuration
const firebaseConfig = {
  apiKey: "AIzaSyAplW7QNugs0cfE5DnW3czwxCagADzwAoU",
  authDomain: "xr-messenger.firebaseapp.com",
  databaseURL: "https://xr-messenger-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "xr-messenger",
  storageBucket: "xr-messenger.firebasestorage.app",
  messagingSenderId: "870444055990",
  appId: "1:870444055990:web:85d306c395839b5b899517",
  measurementId: "G-FCYEG2LT4C"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
