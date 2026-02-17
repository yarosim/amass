import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  QueryConstraint,
} from 'firebase/firestore';
import { db } from './client';

export {
  collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc,
  query, where, orderBy, limit, onSnapshot, serverTimestamp, Timestamp,
};

export function proposalsRef() { return collection(db, 'proposals'); }
export function clientsRef() { return collection(db, 'clients'); }
export function templatesRef() { return collection(db, 'templates'); }
export function promotionsRef() { return collection(db, 'promotions'); }
export function documentsRef() { return collection(db, 'documents'); }
export function orgRef(orgId: string) { return doc(db, 'organizations', orgId); }
export function userRef(uid: string) { return doc(db, 'users', uid); }

export async function getOrgData(orgId: string) {
  const snap = await getDoc(orgRef(orgId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function getUserData(uid: string) {
  const snap = await getDoc(userRef(uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export function orgProposals(orgId: string, constraints: QueryConstraint[] = []) {
  return query(proposalsRef(), where('organizationId', '==', orgId), ...constraints);
}

export function orgClients(orgId: string) {
  return query(clientsRef(), where('organizationId', '==', orgId), orderBy('createdAt', 'desc'));
}

export function orgTemplates(orgId: string) {
  return query(templatesRef(), where('organizationId', '==', orgId), orderBy('createdAt', 'desc'));
}

export function orgPromotions(orgId: string) {
  return query(promotionsRef(), where('organizationId', '==', orgId), orderBy('createdAt', 'desc'));
}
