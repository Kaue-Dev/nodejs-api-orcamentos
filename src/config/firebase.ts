import { initializeApp } from "firebase-admin";
import { getFirestore } from "firebase-admin/firestore"

initializeApp();

export const db = getFirestore();
export const orcamentosCollection = db.collection("orcamentos")