import { useCallback, useState } from 'react'
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useFocusEffect } from 'expo-router'
import { MaterialIcons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useRides } from '@/hooks/useRides'
import { showConfirmation } from '@/utils/notifications'
import { formatDistance } from '@/utils/format'
import { Ride } from '@/types/ride'

export default function Rides () {
  const { myRides, loading, error, fetchMyRides, updateNote, removeRide } = useRides()
  const { top } = useSafeAreaInsets()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState('')

  useFocusEffect(useCallback(() => { fetchMyRides() }, [fetchMyRides]))

  const startEdit = (r: Ride) => { setEditingId(r.id); setDraft(r.note) }
  const saveEdit = async () => {
    if (!editingId) return
    await updateNote(editingId, draft.trim())
    setEditingId(null)
  }
  const askDelete = (r: Ride) => showConfirmation('Delete ride', `Delete your ${formatDistance(r.distance)} ride?`, () => removeRide(r.id))

  return (
    <View className='flex-1 px-6' style={{ paddingTop: top + 16 }}>
      <Text className='font-display text-4xl text-[#F2F7F5]'>MY <Text className='text-[#FF7A33]'>RIDES</Text></Text>
      <Text className='mb-4 text-[#8FB0A6]'>Add a note, or delete a ride</Text>
      {error && <Text className='mb-2 text-[#FF8A8A]'>{error}</Text>}

      <FlatList
        data={myRides}
        keyExtractor={item => item.id}
        refreshing={loading}
        onRefresh={fetchMyRides}
        ListEmptyComponent={!loading ? <Text className='mt-10 text-center text-[#8FB0A6]'>No rides yet. Go to Home and hit RIDE!</Text> : undefined}
        renderItem={({ item }) => (
          <View className='border-b border-[#1F3A34] py-3'>
            <View className='flex-row items-center'>
              <View className='flex-1'>
                <Text className='font-display text-2xl text-[#F2F7F5]'>{formatDistance(item.distance)}</Text>
                <Text className='text-xs text-[#8FB0A6]'>{item.createdAt.slice(0, 10)}</Text>
              </View>
              <TouchableOpacity onPress={() => startEdit(item)} accessibilityLabel='Edit note' className='h-11 w-11 items-center justify-center'>
                <MaterialIcons name='edit' size={22} color='#8FB0A6' />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => askDelete(item)} accessibilityLabel='Delete ride' className='h-11 w-11 items-center justify-center'>
                <MaterialIcons name='delete' size={22} color='#FF6B6B' />
              </TouchableOpacity>
            </View>

            {editingId === item.id ? (
              <View className='mt-1 flex-row items-center'>
                <TextInput value={draft} onChangeText={setDraft} maxLength={60} autoFocus placeholder='Write a note…' placeholderTextColor='#4F7A6E'
                  className='mr-2 flex-1 border-b-2 border-[#FF7A33] py-2 text-[#F2F7F5]' onSubmitEditing={saveEdit} />
                <TouchableOpacity onPress={saveEdit} accessibilityLabel='Save note' className='h-11 w-11 items-center justify-center'><MaterialIcons name='check' size={24} color='#FF7A33' /></TouchableOpacity>
                <TouchableOpacity onPress={() => setEditingId(null)} accessibilityLabel='Cancel' className='h-11 w-11 items-center justify-center'><MaterialIcons name='close' size={22} color='#8FB0A6' /></TouchableOpacity>
              </View>
            ) : (
              !!item.note && <Text className='text-[#F2F7F5]'>{item.note}</Text>
            )}
          </View>
        )}
      />
    </View>
  )
}
