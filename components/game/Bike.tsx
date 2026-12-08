import React, { memo } from 'react'
import { View } from 'react-native'

type Pt = [number, number]

const Line = ({ a, b, t, color, R }: { a: Pt; b: Pt; t: number; color: string; R: number }) => {
  const [x1, y1, x2, y2] = [a[0] * R, a[1] * R, b[0] * R, b[1] * R]
  const len = Math.hypot(x2 - x1, y2 - y1)
  const angle = Math.atan2(y2 - y1, x2 - x1)
  return <View style={{ position: 'absolute', left: (x1 + x2) / 2 - len / 2, top: (y1 + y2) / 2 - (t * R) / 2, width: len, height: t * R, borderRadius: (t * R) / 2, backgroundColor: color, transform: [{ rotate: `${angle}rad` }] }} />
}

const Dot = ({ c, r, color, R }: { c: Pt; r: number; color: string; R: number }) => (
  <View style={{ position: 'absolute', left: (c[0] - r) * R, top: (c[1] - r) * R, width: 2 * r * R, height: 2 * r * R, borderRadius: r * R, backgroundColor: color }} />
)
const Wheel = ({ c, R, angle }: { c: Pt; R: number; angle: number }) => {
  const inner = 2 * R - 2 * (R * 0.16) 
  const spoke = (deg: number) => (
    <View key={deg} style={{ position: 'absolute', left: 0, top: inner / 2 - 1, width: inner, height: 2, backgroundColor: '#7E8A90', transform: [{ rotate: `${deg}deg` }] }} />
  )
  return (
    <View style={{ position: 'absolute', left: (c[0] - 1) * R, top: (c[1] - 1) * R, width: 2 * R, height: 2 * R, borderRadius: R, borderWidth: R * 0.16, borderColor: '#10161A', transform: [{ rotate: `${angle}deg` }] }}>
      {[0, 60, 120].map(spoke)}
      <View style={{ position: 'absolute', left: inner * 0.84, top: inner / 2 - R * 0.1, width: R * 0.2, height: R * 0.2, borderRadius: R * 0.1, backgroundColor: '#FF7A33' }} />
    </View>
  )
}

const Body = memo(function Body ({ R }: { R: number }) {
  const frame = '#E8EEF0'
  return (
    <>
      <Line R={R} t={0.16} color={frame} a={[1, 4]} b={[1.95, 4]} />
      <Line R={R} t={0.16} color={frame} a={[1, 4]} b={[1.45, 2.4]} />
      <Line R={R} t={0.16} color={frame} a={[1.95, 4]} b={[1.45, 2.4]} />
      <Line R={R} t={0.16} color={frame} a={[1.45, 2.4]} b={[2.85, 2.35]} />
      <Line R={R} t={0.18} color={frame} a={[1.95, 4]} b={[2.85, 2.35]} />
      <Line R={R} t={0.16} color={frame} a={[2.85, 2.35]} b={[3.4, 4]} />
      <Line R={R} t={0.14} color="#10161A" a={[2.95, 1.95]} b={[3.2, 1.95]} />
      <Line R={R} t={0.2} color="#10161A" a={[1.15, 2.3]} b={[1.7, 2.3]} />
      <Line R={R} t={0.34} color="#26343B" a={[1.45, 2.15]} b={[2.45, 2.85]} />
      <Line R={R} t={0.28} color="#26343B" a={[2.45, 2.85]} b={[2.05, 3.85]} />
      <Line R={R} t={0.56} color="#FF7A33" a={[1.45, 2.15]} b={[2.15, 0.95]} />
      <Line R={R} t={0.26} color="#FF7A33" a={[2.15, 0.95]} b={[3.0, 1.95]} />
      <Dot R={R} c={[2.3, 0.45]} r={0.5} color="#F2F7F5" />
      <Dot R={R} c={[2.5, 0.55]} r={0.24} color="#E7B48E" />
    </>
  )
})

export default function Bike ({ R, wheel }: { R: number; wheel: number }) {
  return (
    <View style={{ width: 4.4 * R, height: 5 * R }}>
      <Wheel c={[1, 4]} R={R} angle={wheel} />
      <Wheel c={[3.4, 4]} R={R} angle={wheel} />
      <Body R={R} />
    </View>
  )
}
