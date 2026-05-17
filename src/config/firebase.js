import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyBzb8UNDuNS1hUwuAphmjxgSbdfhUAVKJI",
  authDomain: "auth-praktikum-6e3f7.firebaseapp.com",
  projectId: "auth-praktikum-6e3f7",
  storageBucket: "auth-praktikum-6e3f7.firebasestorage.app",
  messagingSenderId: "462826229656",
  appId: "1:462826229656:web:2ad49fcc7740f81b3265ed"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
});

