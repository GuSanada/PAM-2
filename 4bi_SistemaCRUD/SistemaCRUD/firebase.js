
import { initializeApp, getApp, getApps } from "firebase/app";

import {
  initializeAuth,
  getAuth,
  getReactNativePersistence
} from "firebase/auth";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCvxDphxY_kMRarJ92CYGWlbZbMKWKBMvc",
  authDomain: "sistema-crud-8b66d.firebaseapp.com",
  projectId: "sistema-crud-8b66d",
  storageBucket: "sistema-crud-8b66d.firebasestorage.app",
  messagingSenderId: "1007935965433",
  appId: "1:1007935965433:web:324fe522a66a72922f7a28"
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

let auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
} catch (error) {
  auth = getAuth(app);
}

const db = getFirestore(app);

export { app, auth, db };
