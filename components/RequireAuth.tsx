import React, { ReactNode } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { Redirect } from 'expo-router'
import { useAuth } from '@/hooks/useAuth'

export default function RequireAuth ({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <View className='flex-1 items-center justify-center bg-[#0E1F1C]'><ActivityIndicator color='#FF7A33' size='large' /></View>
  if (!user) return <Redirect href='/(auth)/login' />
  return <>{children}</>
}
