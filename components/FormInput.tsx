import React, { useState } from 'react'
import { View, Text, TextInput, TextInputProps } from 'react-native'

export type InputRef = React.ComponentRef<typeof TextInput>
type Props = TextInputProps & { label: string; error?: string; ref?: React.Ref<InputRef> }

export default function FormInput ({ label, error, ref, ...rest }: Props) {
  const [focused, setFocused] = useState(false)
  return (
    <View className='mb-5 w-full'>
      <Text className='font-display text-xs uppercase tracking-widest text-[#8FB0A6]'>{label}</Text>
      <TextInput ref={ref} placeholderTextColor='#4F7A6E' accessibilityLabel={label}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        className={`border-b-2 px-0 py-2 text-lg text-[#F2F7F5] ${error ? 'border-[#FF6B6B]' : focused ? 'border-[#FF7A33]' : 'border-[#2C4F46]'}`} {...rest} />
      {error && <Text className='mt-1 text-sm text-[#FF8A8A]'>{error}</Text>}
    </View>
  )
}
