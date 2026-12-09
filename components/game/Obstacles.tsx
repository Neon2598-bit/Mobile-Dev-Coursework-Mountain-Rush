import React, { memo } from 'react'
import { View } from 'react-native'
import { Kind } from '@/utils/gameEngine'

type P = { w: number; h: number }
const box = { position: 'absolute' } as const

const Rock = ({ w, h }: P) => (
  <View style={{ width: w, height: h }}>
    <View style={{ ...box, left: 0, top: 0, width: w, height: h, backgroundColor: '#7D8590', borderTopLeftRadius: w * 0.55, borderTopRightRadius: w * 0.4, borderBottomLeftRadius: w * 0.12, borderBottomRightRadius: w * 0.12 }} />
    <View style={{ ...box, left: w * 0.16, top: h * 0.15, width: w * 0.3, height: h * 0.22, borderRadius: w * 0.15, backgroundColor: '#A1A8B3' }} />
  </View>
)

const Boulder = ({ w, h }: P) => (
  <View style={{ width: w, height: h }}>
    <View style={{ ...box, left: 0, top: 0, width: w, height: h, backgroundColor: '#5F6670', borderTopLeftRadius: w * 0.45, borderTopRightRadius: w * 0.5, borderBottomLeftRadius: w * 0.1, borderBottomRightRadius: w * 0.1 }} />
    <View style={{ ...box, left: w * 0.08, top: 0, width: w * 0.84, height: h * 0.28, backgroundColor: '#F2F7F5', borderTopLeftRadius: w * 0.4, borderTopRightRadius: w * 0.45, borderBottomLeftRadius: w * 0.3, borderBottomRightRadius: w * 0.3 }} />
    <View style={{ ...box, left: w * 0.5, top: h * 0.42, width: w * 0.06, height: h * 0.36, backgroundColor: '#3F454D', transform: [{ rotate: '15deg' }] }} />
  </View>
)

const Log = ({ w, h }: P) => (
  <View style={{ width: w, height: h }}>
    <View style={{ ...box, left: 0, top: 0, width: w, height: h, borderRadius: h * 0.35, backgroundColor: '#7A4B2A' }} />
    <View style={{ ...box, left: w * 0.38, top: h * 0.18, width: 3, height: h * 0.64, backgroundColor: '#5E3720' }} />
    <View style={{ ...box, left: w * 0.64, top: h * 0.18, width: 3, height: h * 0.64, backgroundColor: '#5E3720' }} />
    <View style={{ ...box, left: 0, top: 0, width: h, height: h, borderRadius: h / 2, backgroundColor: '#C28A55' }} />
    <View style={{ ...box, left: h * 0.27, top: h * 0.27, width: h * 0.46, height: h * 0.46, borderRadius: h * 0.23, backgroundColor: '#9A6538' }} />
  </View>
)

export default memo(function ObstacleView ({ kind, w, h }: { kind: Kind } & P) {
  if (kind === 'boulder') return <Boulder w={w} h={h} />
  if (kind === 'log') return <Log w={w} h={h} />
  return <Rock w={w} h={h} />
})
