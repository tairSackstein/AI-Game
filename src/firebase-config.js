// Firebase web app configuration for the AI-Game project.
// Web API keys are identifiers, not secrets; access is controlled by Firebase
// Security Rules and Authentication settings in the Firebase console.

export const firebaseConfig = {
  apiKey: "AIzaSyDvubGT6Fpg51ZklxNjyCpnCB5jieFKYaQ",
  authDomain: "ai-game-bae1e.firebaseapp.com",
  projectId: "ai-game-bae1e",
  storageBucket: "ai-game-bae1e.firebasestorage.app",
  messagingSenderId: "194230467722",
  appId: "1:194230467722:web:89a13dee17b462a1404173"
};

// Later, once the Firebase SDK is added to the project, initialize with:
//   import { initializeApp } from "firebase/app";
//   import { firebaseConfig } from "./firebase-config.js";
//   const app = initializeApp(firebaseConfig);
