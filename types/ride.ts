// One document in the Firestore collection "rides"
export interface Ride {
  id: string
  userId: string       // who rode (Firebase uid)
  riderName: string
  distance: number     // whole metres ridden
  note: string         // the only field the rider can edit
  createdAt: string    // ISO date text
}
