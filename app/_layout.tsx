import React from 'react'
import { View } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { Stack } from 'expo-router'
import Toast from 'react-native-toast-message'
import { useFonts, Oswald_700Bold } from '@expo-google-fonts/oswald'
import '../globals.css'
import { LoaderProvider } from '@/context/LoaderContext'
import { AuthProvider } from '@/context/AuthContext'
import { RidesProvider } from '@/context/RidesContext'
import { C } from '@/constants/palette'

export default function RootLayout () {
  const [fontsLoaded] = useFonts({ Oswald_700Bold })
  if (!fontsLoaded) return <View style={{ flex: 1, backgroundColor: C.pine }} />
  return (
    <LoaderProvider>
      <AuthProvider>
        <RidesProvider>
          <StatusBar style='light' />
          <Stack screenOptions={{ headerShown: false, animation: 'fade', contentStyle: { backgroundColor: C.pine } }}>
            <Stack.Screen name='game' options={{ gestureEnabled: false }} />
          </Stack>
          <Toast />
        </RidesProvider>
      </AuthProvider>
    </LoaderProvider>
  )
}
