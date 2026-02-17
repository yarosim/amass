import {
  signInWithPopup,
  GoogleAuthProvider,
  OAuthProvider,
  GithubAuthProvider,
  signOut as fbSignOut,
  onAuthStateChanged,
  User,
  signInWithCustomToken,
} from 'firebase/auth';
import { auth } from './client';

const google = new GoogleAuthProvider();
const microsoft = new OAuthProvider('microsoft.com');
const github = new GithubAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, google);
export const signInWithMicrosoft = () => signInWithPopup(auth, microsoft);
export const signInWithGithub = () => signInWithPopup(auth, github);
export const signInWithToken = (token: string) => signInWithCustomToken(auth, token);
export const signOut = () => fbSignOut(auth);
export const onAuthChange = (cb: (user: User | null) => void) =>
  onAuthStateChanged(auth, cb);

export async function getIdToken(): Promise<string | null> {
  const user = auth.currentUser;
  if (!user) return null;
  return user.getIdToken();
}
