import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';

function getServiceAccount() {
  const encoded = process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON;
  if (!encoded) throw new Error('Missing FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON');
  return JSON.parse(Buffer.from(encoded, 'base64').toString('utf-8'));
}

const app =
  getApps().length === 0
    ? initializeApp({ credential: cert(getServiceAccount()) })
    : getApps()[0];

export const adminAuth = getAuth(app);
export const adminDb = getFirestore(app);
export const adminStorage = getStorage(app);
