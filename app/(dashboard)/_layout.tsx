import React from 'react'
import { Tabs } from 'expo-router'
import { MaterialIcons } from '@expo/vector-icons'
import RequireAuth from '@/components/RequireAuth'
import { C } from '@/constants/palette'

const tabs = [
  { name: 'home', title: 'HOME', icon: 'terrain' },
  { name: 'leaderboard', title: 'TOP 10', icon: 'emoji-events' },
  { name: 'rides', title: 'MY RIDES', icon: 'directions-bike' }
] as const

export default function DashboardLayout () {
  return (
    <RequireAuth>
      <Tabs screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: C.pine },
        tabBarActiveTintColor: C.orange,
        tabBarInactiveTintColor: C.sub,
        tabBarLabelStyle: { fontFamily: 'Oswald_700Bold', fontSize: 11, letterSpacing: 1 },
        tabBarStyle: { backgroundColor: C.card, borderTopWidth: 0 }
      }}>
        {tabs.map(t => (
          <Tabs.Screen key={t.name} name={t.name} options={{ title: t.title, tabBarIcon: ({ color, size }) => <MaterialIcons name={t.icon} size={size} color={color as string} /> }} />
        ))}
      </Tabs>
    </RequireAuth>
  )
}
