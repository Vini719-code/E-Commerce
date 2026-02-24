import { initializeApp } from "firebase/app";
import { getDatabase, ref, push } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD7BmauEkRo1_xXbAjH670-6bzKkbbxlrM",
  authDomain: "e-commerce-d7ac7.firebaseapp.com",
  databaseURL: "https://e-commerce-d7ac7-default-rtdb.firebaseio.com",
  projectId: "e-commerce-d7ac7",
  storageBucket: "e-commerce-d7ac7.firebasestorage.app",
  messagingSenderId: "331474915062",
  appId: "1:331474915062:web:bd63326aaf46827d0ea6d7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { app, database, ref, push };
