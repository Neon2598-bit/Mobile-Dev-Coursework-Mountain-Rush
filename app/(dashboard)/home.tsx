import { useCallback } from 'react'
import { Text, TouchableOpacity, View, useWindowDimensions } from 'react-native'
import { router, useFocusEffect } from 'expo-router'
import { MaterialIcons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAuth } from '@/hooks/useAuth'
import { useRides } from '@/hooks/useRides'
import { showConfirmation } from '@/utils/notifications'
import { formatDistance } from '@/utils/format'
import RideButton from '@/components/RideButton'
import MountainScene from '@/components/MountainScene'

export default function Home () {
  const { user, logout } = useAuth()
  const { bestDistance, myRides, fetchMyRides } = useRides()
  const { top } = useSafeAreaInsets()
  const { height: H } = useWindowDimensions()

  useFocusEffect(useCallback(() => { fetchMyRides() }, [fetchMyRides]))

  const confirmLogout = () => showConfirmation('Log out', 'Do you want to log out?', async () => {
    await logout()
    router.replace('/(auth)/login')
  })

  return (
    <View className='flex-1'>
      <MountainScene height={H * 0.46}>
        <View className='absolute left-6 right-4 flex-row items-center' style={{ top: top + 10 }}>
          <Text className='flex-1 font-display text-xl tracking-widest text-[#0E1F1C]'>HEY, {(user?.displayName?.split(' ')[0] ?? 'RIDER').toUpperCase()}</Text>
          <TouchableOpacity onPress={confirmLogout} accessibilityLabel='Log out' className='h-11 w-11 items-center justify-center'>
            <MaterialIcons name='logout' size={24} color='#0E1F1C' />
          </TouchableOpacity>
        </View>
      </MountainScene>

      <View className='flex-1 px-6 pt-5 pb-6'>
        <Text className='font-display text-5xl leading-[52px] text-[#F2F7F5]'>MOUNTAIN <Text className='text-[#FF7A33]'>RUSH</Text></Text>
        <Text className='mt-1 text-[#8FB0A6]'>Ride the ridge. Jump the rocks. Reach the summit.</Text>

        <View className='mt-6 flex-row'>
          <View className='flex-1'>
            <Text className='font-display text-xs tracking-widest text-[#8FB0A6]'>BEST RIDE</Text>
            <Text className='font-display text-3xl text-[#F2F7F5]'>{formatDistance(bestDistance)}</Text>
          </View>
          <View className='mx-4 w-px bg-[#2C4F46]' />
          <View className='flex-1'>
            <Text className='font-display text-xs tracking-widest text-[#8FB0A6]'>RIDES</Text>
            <Text className='font-display text-3xl text-[#F2F7F5]'>{myRides.length}</Text>
          </View>
        </View>

        <View className='flex-1' />
        <RideButton label='Ride' onPress={() => router.push('/game')} />
      </View>
    </View>
  )
}
