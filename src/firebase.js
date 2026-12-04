
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Configuración del proyecto Firebase de la evaluación.
const firebaseConfig = {
  apiKey: "AIzaSyDt6W0uVRQgr9Q3G_a9KpBJQpjI4FEIM7k",
  authDomain: "evaluacion-react-83976.firebaseapp.com",
  projectId: "evaluacion-react-83976",
  storageBucket: "evaluacion-react-83976.firebasestorage.app",
  messagingSenderId: "350916332125",
  appId: "1:350916332125:web:fe5a4c73056bbeb823dbb4",
  measurementId: "G-TYG0801LCR"
};

// Inicializa Firebase.
const app = initializeApp(firebaseConfig);

// Servicios necesarios para los ejercicios 2 y 3.
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;
 