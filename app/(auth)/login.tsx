import { useRef, useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAuth } from '@/hooks/useAuth'
import { useLoader } from '@/hooks/useLoader'
import { isEmail } from '@/utils/validation'
import FormInput, { InputRef } from '@/components/FormInput'
import RideButton from '@/components/RideButton'
import MountainScene from '@/components/MountainScene'

export default function Login () {
  const router = useRouter()
  const { login, register } = useAuth()
  const { isLoading } = useLoader()
  const { top } = useSafeAreaInsets()
  const { height: H } = useWindowDimensions()
  const emailRef = useRef<InputRef>(null)
  const passwordRef = useRef<InputRef>(null)
  const confirmRef = useRef<InputRef>(null)

  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const isRegister = mode === 'register'

  const nameError = submitted && isRegister && name.trim().length < 2 ? 'Enter your name (at least 2 letters)' : undefined
  const emailError = submitted && !isEmail(email) ? 'Enter a valid email, like name@mail.com' : undefined
  const passwordError = submitted && (isRegister ? password.length < 6 : !password)
    ? (isRegister ? 'Password must be at least 6 characters' : 'Enter your password') : undefined
  const confirmError = submitted && isRegister && confirm !== password ? 'Passwords do not match' : undefined

  const switchMode = (m: 'login' | 'register') => { setMode(m); setSubmitted(false) }

  const handleSubmit = async () => {
    setSubmitted(true)
    const valid = isEmail(email) && (isRegister
      ? name.trim().length >= 2 && password.length >= 6 && confirm === password
      : password.length > 0)
    if (!valid) return
    try {
      if (isRegister) await register(name.trim(), email.trim(), password)
      else await login(email.trim(), password)
      router.replace('/(dashboard)/home')
    } catch {}
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className='flex-1'>
      <ScrollView keyboardShouldPersistTaps='handled' contentContainerStyle={{ flexGrow: 1 }}>
        <MountainScene height={H * 0.34}>
          <View style={{ position: 'absolute', top: top + 16, left: 24 }}>
            <Text className='font-display text-5xl text-[#0E1F1C]'>MOUNTAIN</Text>
            <Text className='-mt-2 font-display text-5xl text-[#FF7A33]'>RUSH</Text>
          </View>
        </MountainScene>

        <View className='-mt-6 flex-1 rounded-t-[28px] bg-[#0E1F1C] px-6 pt-6 pb-8'>
          <View className='mb-6 flex-row'>
            {(['login', 'register'] as const).map(m => (
              <TouchableOpacity key={m} onPress={() => switchMode(m)} className='mr-6 h-11 justify-center'>
                <Text className={`font-display text-xl tracking-widest ${mode === m ? 'text-[#F2F7F5]' : 'text-[#4F7A6E]'}`}>{m === 'login' ? 'LOG IN' : 'SIGN UP'}</Text>
                {mode === m && <View className='mt-1 h-[3px] rounded bg-[#FF7A33]' />}
              </TouchableOpacity>
            ))}
          </View>

          {isRegister && <FormInput label='Name' placeholder='Your name' value={name} onChangeText={setName} error={nameError} returnKeyType='next' onSubmitEditing={() => emailRef.current?.focus()} />}
          <FormInput ref={emailRef} label='Email' placeholder='name@mail.com' value={email} onChangeText={setEmail} error={emailError}
            autoCapitalize='none' autoCorrect={false} keyboardType='email-address' returnKeyType='next' onSubmitEditing={() => passwordRef.current?.focus()} />
          <FormInput ref={passwordRef} label='Password' placeholder={isRegister ? 'At least 6 characters' : 'Your password'} value={password} onChangeText={setPassword} error={passwordError}
            secureTextEntry autoCapitalize='none' returnKeyType={isRegister ? 'next' : 'done'} onSubmitEditing={() => (isRegister ? confirmRef.current?.focus() : handleSubmit())} />
          {isRegister && <FormInput ref={confirmRef} label='Confirm password' placeholder='Type it again' value={confirm} onChangeText={setConfirm} error={confirmError}
            secureTextEntry autoCapitalize='none' returnKeyType='done' onSubmitEditing={handleSubmit} />}

          <View className='mt-2'>
            <RideButton label={isRegister ? 'Create account' : 'Start riding'} onPress={handleSubmit} disabled={isLoading} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
