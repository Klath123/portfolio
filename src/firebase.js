// 1. Import necessary functions
import { initializeApp } from "firebase/app";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";

// 2. Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDU-ezlSebLJAp7nlVed8RPOwjXKUKfYSw",
  authDomain: "resume-72945.firebaseapp.com",
  projectId: "resume-72945",
  storageBucket: "resume-72945.firebasestorage.app",
  messagingSenderId: "1007225200936",
  appId: "1:1007225200936:web:e4ed02301251d98f00301d"
};

// 3. Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// 4. Function to fetch the Resume URL
export const fetchResumeUrl = async () => {
  try {
    // Reference the exact path: Collection "resumeLink" -> Document "current"
    const docRef = doc(db, "resumeLink", "current");
    
    // Fetch the document
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      // Extract the 'url' field seen in your screenshot
      const data = docSnap.data();
      const url = data.url; 
      
      console.log("Resume URL:", url);
      return url;
    } else {
      console.log("No such document!");
      return null;
    }
  } catch (error) {
    console.error("Error fetching document:", error);
  }
};

// Update resume URL (overwrite)
export const updateResumeUrl = async (newUrl) => {
  const ref = doc(db, "resumeLink", "current");
  await setDoc(ref, { url: newUrl }); // OVERWRITE existing doc
};