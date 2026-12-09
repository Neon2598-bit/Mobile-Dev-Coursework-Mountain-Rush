import { Platform } from 'react-native'
import { initializeApp, getApps, getApp } from 'firebase/app'
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyB7qnbpBId4C_YZmUszbDIHH1XIa0rJzOE",
  authDomain: "tuk-rush.firebaseapp.com",
  projectId: "tuk-rush",
  storageBucket: "tuk-rush.firebasestorage.app",
  messagingSenderId: "538074553716",
  appId: "1:538074553716:web:497d5db83bcf3bbf172021"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig)

const createAuth = () => {
  if (Platform.OS === 'web') return getAuth(app)
  try {
    return initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) })
  } catch {
    return getAuth(app)
  }
}

export const auth = createAuth()
export const db = getFirestore(app)
