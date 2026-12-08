import { auth } from './firebaseConfig'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, signOut } from 'firebase/auth'

export const loginUser = (email: string, password: string) => signInWithEmailAndPassword(auth, email, password)

export const registerUser = async (fullName: string, email: string, password: string) => {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(cred.user, { displayName: fullName })
  return cred.user
}

export const logoutUser = () => signOut(auth)
