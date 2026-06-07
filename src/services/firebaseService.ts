import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { firebaseConfig, FILE_ID } from "../utils/environment";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export interface Reader {
  id?: string;
  fileId: string;
  timestamp: number;
  respondentId: string;
}

export const registerCompletedReading = async (respondentId: string): Promise<string> => {
  try {
    const readersRef = collection(db, "readers");
    const docRef = await addDoc(readersRef, {
      fileId: FILE_ID,
      timestamp: Date.now(),
      respondentId,
    });
    return docRef.id;
  } catch (error) {
    console.error("Error registering reader:", error);
    throw error;
  }
};

export const getReaders = async (): Promise<Reader[]> => {
  try {
    const readersRef = collection(db, "readers");
    const q = query(readersRef, where("fileId", "==", FILE_ID));
    const querySnapshot = await getDocs(q);
    const readers: Reader[] = [];
    querySnapshot.forEach((doc) => {
      readers.push({
        id: doc.id,
        ...doc.data(),
      } as Reader);
    });
    return readers;
  } catch (error) {
    console.error("Error fetching readers:", error);
    throw error;
  }
};

export const getReaderByRespondentId = async (respondentId: string): Promise<Reader | null> => {
  try {
    const readersRef = collection(db, "readers");
    const q = query(
      readersRef,
      where("fileId", "==", FILE_ID),
      where("respondentId", "==", respondentId)
    );
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
      return null;
    }
    const doc = querySnapshot.docs[0];
    return {
      id: doc.id,
      ...doc.data(),
    } as Reader;
  } catch (error) {
    console.error("Error fetching reader:", error);
    throw error;
  }
};
