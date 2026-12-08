import { db, auth } from './firebaseConfig'
import { collection, addDoc, getDocs, getDoc, doc, updateDoc, deleteDoc, query, where, orderBy, limit } from 'firebase/firestore'
import { Ride } from '@/types/ride'

const ridesCollection = collection(db, 'rides')
const toRide = (d: any): Ride => ({ id: d.id, ...(d.data() as Omit<Ride, 'id'>) })

export const addRide = async (distance: number): Promise<Ride> => {
  const user = auth.currentUser
  if (!user) throw new Error('Not authenticated')
  const data = {
    userId: user.uid,
    riderName: user.displayName || 'Rider',
    distance,
    note: '',
    createdAt: new Date().toISOString()
  }
  const ref = await addDoc(ridesCollection, data)
  return { id: ref.id, ...data }
}

export const getMyRides = async (): Promise<Ride[]> => {
  const user = auth.currentUser
  if (!user) return []
  const snap = await getDocs(query(ridesCollection, where('userId', '==', user.uid)))
  return snap.docs.map(toRide).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export const getLeaderboard = async (): Promise<{ top: Ride[]; me: { rank: number; distance: number } | null }> => {
  const snap = await getDocs(query(ridesCollection, orderBy('distance', 'desc'), limit(200)))
  const best = new Map<string, Ride>()
  snap.docs.map(toRide).forEach(r => { if (!best.has(r.userId)) best.set(r.userId, r) })
  const ranked = [...best.values()]
  const idx = ranked.findIndex(r => r.userId === auth.currentUser?.uid)
  return { top: ranked.slice(0, 10), me: idx >= 0 ? { rank: idx + 1, distance: ranked[idx].distance } : null }
}

export const updateRideNote = async (id: string, note: string) => {
  const user = auth.currentUser
  if (!user) return
  const ref = doc(db, 'rides', id)
  const snap = await getDoc(ref)
  if (!snap.exists() || snap.data().userId !== user.uid) return
  await updateDoc(ref, { note: note.slice(0, 60) })
}

export const deleteRide = async (id: string) => {
  const user = auth.currentUser
  if (!user) return
  const ref = doc(db, 'rides', id)
  const snap = await getDoc(ref)
  if (!snap.exists() || snap.data().userId !== user.uid) return
  await deleteDoc(ref)
}
