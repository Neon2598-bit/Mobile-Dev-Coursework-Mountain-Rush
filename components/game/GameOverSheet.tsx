import React from 'react'
import { Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import RideButton from '@/components/RideButton'
import { formatDistance } from '@/utils/format'

type Props = {
  distance: number
  best: number
  isBest: boolean
  save: 'saving' | 'saved' | 'error'
  onRetrySave: () => void
  onAgain: () => void
  onHome: () => void
}

export default function GameOverSheet ({ distance, best, isBest, save, onRetrySave, onAgain, onHome }: Props) {
  const { bottom } = useSafeAreaInsets()
  return (
    <View className='absolute bottom-0 left-0 right-0 rounded-t-[32px] bg-[#16302B] px-6 pt-4' style={{ paddingBottom: bottom + 20 }}>
      <View className='mb-4 h-1 w-12 self-center rounded-full bg-[#2C4F46]' />
      <Text className='font-display text-sm tracking-widest text-[#FF7A33]'>{isBest ? 'NEW PERSONAL BEST' : 'RIDE OVER'}</Text>
      <Text className='font-display text-6xl text-[#F2F7F5]'>{formatDistance(distance)}</Text>
      <Text className='text-[#8FB0A6]'>Your best: {formatDistance(best)}</Text>

      <View className='my-4 flex-row items-center justify-between'>
        <Text className={save === 'error' ? 'text-[#FF8A8A]' : 'text-[#8FB0A6]'}>
          {save === 'saving' ? 'Saving your ride…' : save === 'saved' ? 'Ride saved ✓' : 'Could not save your ride'}
        </Text>
        {save === 'error' && <Text onPress={onRetrySave} className='font-display tracking-widest text-[#FF7A33]'>TRY AGAIN</Text>}
      </View>

      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View className='flex-1'><RideButton label='Ride again' onPress={onAgain} /></View>
        <View className='flex-1'><RideButton label='Home' variant='outline' onPress={onHome} /></View>
      </View>
    </View>
  )
}
