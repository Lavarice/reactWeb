import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyB41kf9ICabQGmx5p_eOpEBjyiezthDpE8",
  authDomain: "my-app-32f59.firebaseapp.com",
  projectId: "my-app-32f59",
  storageBucket: "my-app-32f59.firebasestorage.app",
  messagingSenderId: "602870136992",
  appId: "1:602870136992:web:7a7d6d80e3656eab0689c5"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export {auth};