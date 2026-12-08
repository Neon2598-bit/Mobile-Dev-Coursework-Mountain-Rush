import { Redirect } from 'expo-router'
import { View, ActivityIndicator } from 'react-native'
import { useAuth } from '@/hooks/useAuth'

export default function Index () {
  const { user, loading } = useAuth()
  if (loading) return <View className='flex-1 items-center justify-center bg-[#0E1F1C]'><ActivityIndicator size='large' color='#FF7A33' /></View>
  return <Redirect href={user ? '/(dashboard)/home' : '/(auth)/login'} />
}
