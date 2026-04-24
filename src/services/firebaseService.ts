import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { firebaseConfig, CONFESSION_ID } from "../utils/environment";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export interface Response {
  id?: string;
  confessionId: string;
  answer: "mas" | "amigos";
  timestamp: number;
  respondentId: string;
}

export interface ConfessionData {
  id?: string;
  createdAt: number;
  message: string;
  totalResponses: number;
}

export const saveResponse = async (answer: "mas" | "amigos", respondentId: string): Promise<string> => {
  try {
    const responsesRef = collection(db, "responses");
    const docRef = await addDoc(responsesRef, {
      confessionId: CONFESSION_ID,
      answer,
      timestamp: Date.now(),
      respondentId,
    });
    return docRef.id;
  } catch (error) {
    console.error("Error saving response:", error);
    throw error;
  }
};

export const getResponses = async (): Promise<Response[]> => {
  try {
    const responsesRef = collection(db, "responses");
    const q = query(responsesRef, where("confessionId", "==", CONFESSION_ID));
    const querySnapshot = await getDocs(q);
    const responses: Response[] = [];
    querySnapshot.forEach((doc) => {
      responses.push({
        id: doc.id,
        ...doc.data(),
      } as Response);
    });
    return responses;
  } catch (error) {
    console.error("Error fetching responses:", error);
    throw error;
  }
};

export const getResponseByRespondentId = async (respondentId: string): Promise<Response | null> => {
  try {
    const responsesRef = collection(db, "responses");
    const q = query(
      responsesRef,
      where("confessionId", "==", CONFESSION_ID),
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
    } as Response;
  } catch (error) {
    console.error("Error fetching response:", error);
    throw error;
  }
};
