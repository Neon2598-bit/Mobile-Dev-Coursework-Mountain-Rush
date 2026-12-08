import { RidesContext } from '@/context/RidesContext'
import { useContext } from 'react'

export const useRides = () => {
  const context = useContext(RidesContext)
  if (!context) throw new Error('useRides must be used within a RidesProvider')
  return context
}
