// src/firebase/analytics.js
import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  serverTimestamp,
  query,
  orderBy,
  limit,
  getDocs,
  deleteDoc,
  doc,
  where,
  getCountFromServer
} from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDU-ezlSebLJAp7nlVed8RPOwjXKUKfYSw",
  authDomain: "resume-72945.firebasestorage.app",
  projectId: "resume-72945",
  storageBucket: "resume-72945.firebasestorage.app",
  messagingSenderId: "1007225200936",
  appId: "1:1007225200936:web:e4ed02301251d98f00301d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig, "analytics");
export const db = getFirestore(app);

// Collection references
export const visitorsCollection = collection(db, "visitors");
export const uniqueVisitorsCollection = collection(db, "uniqueVisitors");
export { serverTimestamp };

// Function to maintain unique visitors collection (max 2000 records)
export const manageUniqueVisitors = async () => {
  try {
    // Get total count of unique visitors
    const countSnapshot = await getCountFromServer(uniqueVisitorsCollection);
    const totalCount = countSnapshot.data().count;
    
    // If we have more than 2000 records, delete the oldest ones
    if (totalCount > 2000) {
      const recordsToDelete = totalCount - 2000;
      
      // Query for oldest records
      const oldRecordsQuery = query(
        uniqueVisitorsCollection,
        orderBy("firstSeen", "asc"), // Oldest first
        limit(recordsToDelete)
      );
      
      const oldRecordsSnapshot = await getDocs(oldRecordsQuery);
      
      // Delete the oldest records
      const deletePromises = oldRecordsSnapshot.docs.map(docSnapshot => 
        deleteDoc(doc(uniqueVisitorsCollection, docSnapshot.id))
      );
      
      await Promise.all(deletePromises);
      console.log(`Deleted ${recordsToDelete} old unique visitor records`);
    }
  } catch (error) {
    console.error("Error managing unique visitors:", error);
  }
};

// Function to check if visitor is unique and add them
export const trackUniqueVisitor = async (visitorData) => {
  try {
    // Generate a fingerprint for this visitor (using browser + OS + screen resolution)
    const fingerprint = `${visitorData.browser}_${visitorData.os}_${visitorData.screenResolution}_${visitorData.language}`;
    
    // Check if this fingerprint already exists
    const existingQuery = query(
      uniqueVisitorsCollection,
      where("fingerprint", "==", fingerprint),
      limit(1)
    );
    
    const existingSnapshot = await getDocs(existingQuery);
    
    if (existingSnapshot.empty) {
      // This is a new unique visitor
      const uniqueVisitorData = {
        ...visitorData,
        fingerprint: fingerprint,
        firstSeen: serverTimestamp(),
        lastSeen: serverTimestamp(),
        visitCount: 1
      };
      
      // Add to unique visitors collection
      await addDoc(uniqueVisitorsCollection, uniqueVisitorData);
      
      // Manage collection size
      await manageUniqueVisitors();
      
      console.log("New unique visitor added");
      return true; // Was added as unique
    } else {
      // Update existing unique visitor
      const existingDoc = existingSnapshot.docs[0];
      const existingData = existingDoc.data();
      
      await addDoc(uniqueVisitorsCollection, {
        ...existingData,
        lastSeen: serverTimestamp(),
        visitCount: (existingData.visitCount || 1) + 1,
        updatedAt: serverTimestamp()
      });
      
      console.log("Existing unique visitor updated");
      return false; // Was not unique
    }
  } catch (error) {
    console.error("Error tracking unique visitor:", error);
    return false;
  }
};