import React, { ReactNode } from 'react'
import { View, useWindowDimensions } from 'react-native'
import { Backdrop } from '@/components/game/Scenery'
import Bike from '@/components/game/Bike'
import { SKY, SUN } from '@/constants/palette'

export default function MountainScene ({ height, children }: { height: number; children?: ReactNode }) {
  const { width: W } = useWindowDimensions()
  const R = W * 0.06
  const groundY = height * 0.8
  return (
    <View style={{ width: W, height, overflow: 'hidden' }}>
      <Backdrop W={W} H={height} groundY={groundY} scroll={0} sky={SKY[0]} sun={SUN[0]} dim={0} />
      <View style={{ position: 'absolute', left: W * 0.52, top: groundY - 5 * R + 2 }}>
        <Bike R={R} wheel={0} />
      </View>
      {children}
    </View>
  )
}
