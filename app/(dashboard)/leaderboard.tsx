import { useCallback } from 'react'
import { FlatList, Text, View } from 'react-native'
import { useFocusEffect } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useRides } from '@/hooks/useRides'
import { useAuth } from '@/hooks/useAuth'
import { formatDistance } from '@/utils/format'

export default function Leaderboard () {
  const { leaderboard, myRank, fetchLeaderboard, loading, error } = useRides()
  const { user } = useAuth()
  const { top } = useSafeAreaInsets()

  useFocusEffect(useCallback(() => { fetchLeaderboard() }, [fetchLeaderboard]))

  return (
    <View className='flex-1 px-6' style={{ paddingTop: top + 16 }}>
      <Text className='font-display text-4xl text-[#F2F7F5]'>TOP <Text className='text-[#FF7A33]'>10</Text></Text>
      <Text className='mb-4 text-[#8FB0A6]'>{myRank ? `You are #${myRank.rank} on the mountain` : 'The longest ride of every rider'}</Text>
      {error && <Text className='mb-2 text-[#FF8A8A]'>{error}</Text>}

      <FlatList
        data={leaderboard}
        keyExtractor={item => item.id}
        refreshing={loading}
        onRefresh={fetchLeaderboard}
        ListEmptyComponent={!loading ? <Text className='mt-10 text-center text-[#8FB0A6]'>No rides yet. Be the first on the mountain!</Text> : undefined}
        renderItem={({ item, index }) => {
          const mine = item.userId === user?.uid
          return (
            <View className={`flex-row items-center border-b border-[#1F3A34] py-4 ${mine ? 'border-l-4 border-l-[#FF7A33] bg-[#16302B] pl-3' : ''}`}>
              <Text className={`w-12 font-display text-3xl ${index === 0 ? 'text-[#FF7A33]' : 'text-[#4F7A6E]'}`}>{index + 1}</Text>
              <Text className='flex-1 text-base text-[#F2F7F5]' numberOfLines={1}>{item.riderName}{mine ? '  (you)' : ''}</Text>
              <Text className='font-display text-xl text-[#F2F7F5]'>{formatDistance(item.distance)}</Text>
            </View>
          )
        }}
      />
    </View>
  )
}
