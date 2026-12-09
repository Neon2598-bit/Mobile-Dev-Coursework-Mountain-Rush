import { useEffect, useRef, useState } from 'react'
import { Pressable, Text, Vibration, View, useWindowDimensions } from 'react-native'
import { router } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import RequireAuth from '@/components/RequireAuth'
import { Backdrop } from '@/components/game/Scenery'
import Bike from '@/components/game/Bike'
import ObstacleView from '@/components/game/Obstacles'
import GameOverSheet from '@/components/game/GameOverSheet'
import { useRides } from '@/hooks/useRides'
import { createWorld, step, tap, sizeOf, stageOf, STAGE_METRES, Obstacle, Sizes } from '@/utils/gameEngine'
import { initSound, startRide, updateRide, updateLog, playJump, playLand, playCrash, stopLoops, stopAllSounds, isMuted, setMuted } from '@/utils/sound'
import { formatDistance } from '@/utils/format'
import { lerp, mix } from '@/utils/color'
import { SKY, SUN, DIM, STAGE_NAMES } from '@/constants/palette'

type Phase = 'ready' | 'playing' | 'over'

function logLoudness (obstacles: Obstacle[], { W, bikeX }: Sizes) {
  let loudest = 0
  for (const o of obstacles) {
    if (o.kind !== 'log' || o.x > W) continue
    const d = o.x >= bikeX ? o.x - bikeX : (bikeX - o.x) * 2
    const v = Math.pow(Math.max(0, 1 - d / (W * 0.85)), 1.5) * 0.9
    if (v > loudest) loudest = v
  }
  return loudest
}

export default function GameScreen () {
  const [round, setRound] = useState(0)
  return <RequireAuth><Game key={round} onAgain={() => setRound(r => r + 1)} /></RequireAuth>
}

function Game ({ onAgain }: { onAgain: () => void }) {
  const { width: W, height: H } = useWindowDimensions()
  const { top } = useSafeAreaInsets()
  const { bestDistance, createRide } = useRides()

  const R = W * 0.045
  const groundY = H * 0.62
  const bikeX = W * 0.2
  const sizes = { W, R, bikeX }

  const [phase, setPhase] = useState<Phase>('ready')
  const [save, setSave] = useState<'saving' | 'saved' | 'error'>('saving')
  const [, setFrame] = useState(0)
  const [startBest] = useState(bestDistance)
  const [muted, setMutedState] = useState(isMuted())

  useEffect(() => {
    initSound()
    return () => stopAllSounds()
  }, [])

  const toggleSound = () => {
    setMuted(!muted)
    setMutedState(!muted)
  }

  const world = useRef(createWorld(W)).current

  useEffect(() => {
    if (phase !== 'playing') return
    let last = Date.now()
    startRide()
    let id = requestAnimationFrame(function loop () {
      const now = Date.now()
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const wasOnGround = world.y === 0
      if (step(world, dt, sizes)) {
        Vibration.vibrate(300)
        stopLoops()
        playCrash()
        setPhase('over')
        return
      }
      const onGround = world.y === 0
      if (wasOnGround && !onGround) playJump()
      else if (!wasOnGround && onGround) playLand()
      updateRide(world.speed / (W * 0.6), onGround)
      updateLog(logLoudness(world.obstacles, sizes))
      setFrame(f => f + 1)
      id = requestAnimationFrame(loop)
    })
    return () => { cancelAnimationFrame(id); stopLoops() }
  }, [phase]) // eslint-disable-line react-hooks/exhaustive-deps

  const finalDistance = Math.floor(world.dist)
  const saveRide = () => {
    setSave('saving')
    createRide(finalDistance).then(() => setSave('saved')).catch(() => setSave('error'))
  }
  useEffect(() => { if (phase === 'over') saveRide() }, [phase]) // eslint-disable-line react-hooks/exhaustive-deps

  const onTap = () => {
    if (phase === 'ready') setPhase('playing')
    else if (phase === 'playing') tap(world)
  }

  const stage = stageOf(world.dist)
  const progress = (world.dist % STAGE_METRES) / STAGE_METRES
  const a = stage % 4, b = (stage + 1) % 4
  const sky = mix(SKY[a], SKY[b], progress)
  const sun = mix(SUN[a], SUN[b], progress)
  const dim = lerp(DIM[a], DIM[b], progress)
  const crashed = phase === 'over'
  const tilt = crashed ? 70 : Math.max(-25, Math.min(25, -world.vy / (R * 1.2)))
  const shadow = { textShadowColor: 'rgba(0,0,0,0.35)', textShadowRadius: 4, textShadowOffset: { width: 0, height: 2 } }

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <Backdrop W={W} H={H} groundY={groundY} scroll={world.scroll} sky={sky} sun={sun} dim={dim} />

      {world.obstacles.map(o => {
        const s = sizeOf(o.kind, R)
        return (
          <View key={o.id} style={{ position: 'absolute', left: o.x, top: groundY - s.h + 2 }}>
            <ObstacleView kind={o.kind} w={s.w} h={s.h} />
          </View>
        )
      })}

      <View style={{ position: 'absolute', left: bikeX, top: groundY - 5 * R - world.y + 2, transform: [{ rotate: `${tilt}deg` }] }}>
        <Bike R={R} wheel={world.wheel} />
      </View>

      <Pressable style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} onPressIn={onTap} accessibilityLabel='Tap to jump' />

      <View pointerEvents='none' style={{ position: 'absolute', top: top + 10, left: 0, right: 0, alignItems: 'center' }}>
        <Text className='font-display text-5xl text-white' style={shadow}>{formatDistance(Math.floor(world.dist))}</Text>
        <Text className='font-display text-xs tracking-widest text-white' style={shadow}>STAGE {stage + 1} · {STAGE_NAMES[stage % 4].toUpperCase()}</Text>
        <View style={{ width: W * 0.5, height: 4, marginTop: 6, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.35)' }}>
          <View style={{ width: `${progress * 100}%`, height: 4, borderRadius: 2, backgroundColor: '#FF7A33' }} />
        </View>
      </View>
      <Pressable onPress={toggleSound} hitSlop={12} accessibilityLabel={muted ? 'Turn sound on' : 'Turn sound off'}
        style={{ position: 'absolute', left: 16, top: top + 12 }}>
        <Ionicons name={muted ? 'volume-mute' : 'volume-high'} size={24} color='#FFFFFF' style={shadow} />
      </Pressable>
      <Text pointerEvents='none' className='absolute right-4 font-display text-xs tracking-widest text-white' style={{ top: top + 14, ...shadow }}>
        BEST {formatDistance(Math.max(bestDistance, finalDistance))}
      </Text>

      {phase === 'ready' && (
        <View pointerEvents='none' style={{ position: 'absolute', left: 0, right: 0, top: groundY + 40, alignItems: 'center' }}>
          <Text className='font-display text-4xl tracking-widest text-[#F2F7F5]'>TAP TO RIDE</Text>
          <Text className='mt-1 text-[#F2F7F5]/80'>Tap anywhere to jump over the obstacles</Text>
        </View>
      )}

      {crashed && (
        <GameOverSheet distance={finalDistance} best={Math.max(startBest, finalDistance)} isBest={finalDistance > startBest && finalDistance > 0}
          save={save} onRetrySave={saveRide} onAgain={onAgain} onHome={() => router.replace('/(dashboard)/home')} />
      )}
    </View>
  )
}
