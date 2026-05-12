// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyASNvw6yObNNbgVXLQ6Gkuxg0HfpghR86k",
  authDomain: "karan-modz.firebaseapp.com",
  databaseURL: "https://karan-modz-default-rtdb.firebaseio.com",
  projectId: "karan-modz",
  storageBucket: "karan-modz.firebasestorage.app",
  messagingSenderId: "816921600402",
  appId: "1:816921600402:web:c88154bf919eb2c971e14b",
  measurementId: "G-3HF0RV1SSH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };onst app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };