import React from 'react'
import { Pressable, Text } from 'react-native'

type Props = { label: string; onPress: () => void; variant?: 'solid' | 'outline'; disabled?: boolean }

export default function RideButton ({ label, onPress, variant = 'solid', disabled }: Props) {
  const solid = variant === 'solid'
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole='button' accessibilityLabel={label}
      className={`items-center rounded-xl py-4 active:opacity-80 ${solid ? 'bg-[#FF7A33]' : 'border-2 border-[#2C4F46]'} ${disabled ? 'opacity-50' : ''}`}>
      <Text className={`font-display text-lg uppercase tracking-widest ${solid ? 'text-[#0E1F1C]' : 'text-[#F2F7F5]'}`}>{label}</Text>
    </Pressable>
  )
}
