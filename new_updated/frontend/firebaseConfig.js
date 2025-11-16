// firebaseConfig.js
import { initializeApp } from 'firebase/app';
// Import the necessary functions for persisted auth
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyA6tcyvv3GKq11QArE9erlX51WBdRIW7y8",
  authDomain: "monitoring-app-58765.firebaseapp.com",
  projectId: "monitoring-app-58765",
  storageBucket: "monitoring-app-58765.appspot.com", // Corrected this line
  messagingSenderId: "457320899585",
  appId: "1:457320899585:web:b519df6804079eb5a0cc00",
  measurementId: "G-0R91BJFWQT"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// -- MODIFIED SECTION --
// Initialize Firebase Auth with persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

// Export the app instance if you need it elsewhere
export default app;