import React, { createContext, useCallback, useEffect, useMemo, useState, ReactNode } from 'react'
import { Ride } from '@/types/ride'
import { addRide, getMyRides, getLeaderboard, updateRideNote, deleteRide } from '@/services/rideService'
import { useAuth } from '@/hooks/useAuth'
import { showToast } from '@/utils/notifications'
import { friendlyError } from '@/utils/errors'

type MyRank = { rank: number; distance: number }

interface RidesContextType {
  myRides: Ride[]
  leaderboard: Ride[]
  myRank: MyRank | null
  bestDistance: number
  loading: boolean
  error: string | null
  fetchMyRides: () => Promise<void>
  fetchLeaderboard: () => Promise<void>
  createRide: (distance: number) => Promise<void>
  updateNote: (id: string, note: string) => Promise<void>
  removeRide: (id: string) => Promise<void>
}

export const RidesContext = createContext<RidesContextType>(null!)

export const RidesProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const [myRides, setMyRides] = useState<Ride[]>([])
  const [leaderboard, setLeaderboard] = useState<Ride[]>([])
  const [myRank, setMyRank] = useState<MyRank | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setMyRides([]); setLeaderboard([]); setMyRank(null)
  }, [user?.uid])

  const fetchMyRides = useCallback(async () => {
    try {
      setLoading(true); setError(null)
      setMyRides(await getMyRides())
    } catch (e) {
      setError(friendlyError(e))
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchLeaderboard = useCallback(async () => {
    try {
      setLoading(true); setError(null)
      const result = await getLeaderboard()
      setLeaderboard(result.top)
      setMyRank(result.me)
    } catch (e) {
      setError(friendlyError(e))
    } finally {
      setLoading(false)
    }
  }, [])

  const createRide = useCallback(async (distance: number) => {
    const created = await addRide(distance)
    setMyRides(list => [created, ...list])
  }, [])

  const updateNote = useCallback(async (id: string, note: string) => {
    try {
      await updateRideNote(id, note)
      setMyRides(list => list.map(r => (r.id === id ? { ...r, note } : r)))
      showToast('success', 'Note saved')
    } catch (e) {
      showToast('error', 'Could not save note', friendlyError(e))
    }
  }, [])

  const removeRide = useCallback(async (id: string) => {
    try {
      await deleteRide(id)
      setMyRides(list => list.filter(r => r.id !== id))
      showToast('success', 'Ride deleted')
    } catch (e) {
      showToast('error', 'Could not delete', friendlyError(e))
    }
  }, [])

  const bestDistance = useMemo(() => Math.max(0, ...myRides.map(r => r.distance)), [myRides])

  return (
    <RidesContext.Provider value={{ myRides, leaderboard, myRank, bestDistance, loading, error, fetchMyRides, fetchLeaderboard, createRide, updateNote, removeRide }}>
      {children}
    </RidesContext.Provider>
  )
}
