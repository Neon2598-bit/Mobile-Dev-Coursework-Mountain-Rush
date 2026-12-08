import React, { createContext, useState, useEffect, ReactNode } from 'react'
import { onAuthStateChanged, User } from 'firebase/auth'
import { auth } from '@/services/firebaseConfig'
import { loginUser, registerUser, logoutUser } from '@/services/authService'
import { useLoader } from '@/hooks/useLoader'
import { showToast } from '@/utils/notifications'
import { friendlyError } from '@/utils/errors'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  register: async () => {},
  logout: async () => {}
})

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { showLoader, hideLoader } = useLoader()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, usr => {
      setUser(usr)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const login = async (email: string, password: string) => {
    try {
      showLoader()
      await loginUser(email, password)
      showToast('success', 'Welcome back!')
    } catch (err: any) {
      showToast('error', 'Login failed', friendlyError(err))
      throw err
    } finally {
      hideLoader()
    }
  }

  const register = async (name: string, email: string, password: string) => {
    try {
      showLoader()
      await registerUser(name, email, password)
      showToast('success', 'Account created')
    } catch (err: any) {
      showToast('error', 'Registration failed', friendlyError(err))
      throw err
    } finally {
      hideLoader()
    }
  }

  const logout = async () => {
    try {
      showLoader()
      await logoutUser()
      showToast('success', 'Logged out')
    } catch (err: any) {
      showToast('error', 'Logout failed', err.message)
      throw err
    } finally {
      hideLoader()
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
