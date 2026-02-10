import { initializeApp } from "@firebase/app";
import { getAuth, inMemoryPersistence, setPersistence } from "@firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAGRvPlb2PgayF2K08iTn-O0PFv5rlNoKk",
    authDomain: "prashanthi-uniforms-a888c.firebaseapp.com",
    projectId: "prashanthi-uniforms-a888c",
    storageBucket: "prashanthi-uniforms-a888c.firebasestorage.app",
    messagingSenderId: "144250445556",
    appId: "1:144250445556:web:f5657d5c851cc2c5ecc8a1",
    measurementId: "G-WKF8JCF411"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Disable persistence - users will be logged out on page refresh
setPersistence(auth, inMemoryPersistence);

export default app;
