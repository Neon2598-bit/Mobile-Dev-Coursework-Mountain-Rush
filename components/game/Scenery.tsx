import React, { memo, ReactNode } from 'react'
import { View } from 'react-native'

const fill = { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 } as const

const Tri = ({ left, baseY, w, h, color }: { left: number; baseY: number; w: number; h: number; color: string }) => (
  <View style={{ position: 'absolute', left, top: baseY - h, width: 0, height: 0, borderLeftWidth: w / 2, borderRightWidth: w / 2, borderBottomWidth: h, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: color }} />
)

export function Loop ({ total, shift, children }: { total: number; shift: number; children: ReactNode }) {
  const x = -(shift % total)
  return (
    <>
      <View style={{ position: 'absolute', top: 0, bottom: 0, left: x, width: total }}>{children}</View>
      <View style={{ position: 'absolute', top: 0, bottom: 0, left: x + total, width: total }}>{children}</View>
    </>
  )
}

type G = { T: number; H: number; groundY: number }

const PEAKS = [{ x: 0, w: 0.4, h: 0.3 }, { x: 0.25, w: 0.45, h: 0.42 }, { x: 0.58, w: 0.4, h: 0.28 }, { x: 0.78, w: 0.22, h: 0.2 }]
export const Peaks = memo(function Peaks ({ T, H, groundY }: G) {
  return (
    <>
      {PEAKS.map((p, i) => {
        const w = p.w * T, h = p.h * H, left = p.x * T
        return (
          <React.Fragment key={i}>
            <Tri left={left} baseY={groundY} w={w} h={h} color={i % 2 ? '#5E8A94' : '#4C7482'} />
            <Tri left={left + w / 2 - w * 0.17} baseY={groundY - h * 0.66} w={w * 0.34} h={h * 0.34} color='#F2F7F5' />
          </React.Fragment>
        )
      })}
    </>
  )
})

const HILLS = [{ x: 0.02, d: 0.62, up: 0.1 }, { x: 0.5, d: 0.48, up: 0.07 }]
export const Hills = memo(function Hills ({ T, H, groundY }: G) {
  return (
    <>
      {HILLS.map((s, i) => (
        <View key={i} style={{ position: 'absolute', left: s.x * T, top: groundY - s.up * H, width: s.d * T, height: s.d * T, borderRadius: (s.d * T) / 2, backgroundColor: i ? '#2C6B4D' : '#235B41' }} />
      ))}
    </>
  )
})

const PINES = [{ x: 0.03, s: 1 }, { x: 0.13, s: 0.7 }, { x: 0.22, s: 0.9 }, { x: 0.36, s: 1.1 }, { x: 0.5, s: 0.75 }, { x: 0.62, s: 1 }, { x: 0.75, s: 0.8 }, { x: 0.88, s: 1.05 }]
export const Pines = memo(function Pines ({ T, groundY, R }: { T: number; groundY: number; R: number }) {
  return (
    <>
      {PINES.map((p, i) => {
        const s = p.s, cx = p.x * T, color = i % 2 ? '#14402E' : '#1B5A3F'
        return (
          <React.Fragment key={i}>
            <View style={{ position: 'absolute', left: cx - 0.2 * R, top: groundY - R, width: 0.4 * R, height: R + 2, backgroundColor: '#4B3322' }} />
            <Tri left={cx - 1.7 * R * s} baseY={groundY - 0.6 * R} w={3.4 * R * s} h={3 * R * s} color={color} />
            <Tri left={cx - 1.3 * R * s} baseY={groundY - 0.6 * R - 1.9 * R * s} w={2.6 * R * s} h={2.6 * R * s} color={color} />
          </React.Fragment>
        )
      })}
    </>
  )
})

export const Ground = memo(function Ground ({ groundY }: { groundY: number }) {
  return (
    <>
      <View style={{ position: 'absolute', left: 0, right: 0, top: groundY, bottom: 0, backgroundColor: '#6B4A32' }} />
      <View style={{ position: 'absolute', left: 0, right: 0, top: groundY, height: 8, backgroundColor: '#6DA34D' }} />
      <View style={{ position: 'absolute', left: 0, right: 0, top: groundY + 8, height: 5, backgroundColor: '#4F3724' }} />
    </>
  )
})

const STONES = [{ x: 0.04, y: 0.04 }, { x: 0.15, y: 0.09 }, { x: 0.27, y: 0.05 }, { x: 0.4, y: 0.11 }, { x: 0.52, y: 0.06 }, { x: 0.63, y: 0.1 }, { x: 0.76, y: 0.04 }, { x: 0.88, y: 0.08 }]
export const Stones = memo(function Stones ({ T, H, groundY }: G) {
  return (
    <>
      {STONES.map((s, i) => (
        <View key={i} style={{ position: 'absolute', left: s.x * T, top: groundY + 18 + s.y * H, width: 14 + (i % 3) * 8, height: 7 + (i % 2) * 3, borderRadius: 6, backgroundColor: i % 2 ? '#8A6A4F' : '#563C28' }} />
      ))}
    </>
  )
})

type BackdropProps = { W: number; H: number; groundY: number; scroll: number; sky: string; sun: string; dim: number }

export function Backdrop ({ W, H, groundY, scroll, sky, sun, dim }: BackdropProps) {
  const T = W * 1.3
  const R = W * 0.045
  return (
    <View pointerEvents='none' style={fill}>
      <View style={{ ...fill, backgroundColor: sky }} />
      <View style={{ position: 'absolute', left: W * 0.68, top: groundY * 0.2, width: W * 0.2, height: W * 0.2, borderRadius: W * 0.1, backgroundColor: sun }} />
      <Loop total={T} shift={scroll * 0.06}><Peaks T={T} H={H} groundY={groundY} /></Loop>
      <Loop total={T} shift={scroll * 0.22}><Hills T={T} H={H} groundY={groundY} /></Loop>
      <Loop total={T} shift={scroll * 0.5}><Pines T={T} groundY={groundY} R={R} /></Loop>
      <Ground groundY={groundY} />
      <Loop total={T} shift={scroll}><Stones T={T} H={H} groundY={groundY} /></Loop>
      {dim > 0 && <View style={{ ...fill, backgroundColor: '#0A1030', opacity: dim }} />}
    </View>
  )
}
