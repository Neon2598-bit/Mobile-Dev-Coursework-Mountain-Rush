import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio'

type Name = 'jump' | 'land' | 'crash' | 'ride' | 'log'

const SOURCES: Record<Name, number> = {
  jump: require('../assets/sounds/jump.wav'),
  land: require('../assets/sounds/land.wav'),
  crash: require('../assets/sounds/crash.wav'),
  ride: require('../assets/sounds/ride.wav'),
  log: require('../assets/sounds/log.wav')
}

const LOOPS: Name[] = ['ride', 'log']
const players: Partial<Record<Name, AudioPlayer>> = {}
const looping: Partial<Record<Name, boolean>> = {}
const lastVolume: Partial<Record<Name, number>> = {}
let lastRate = 0
let muted = false

const safe = (fn: () => void) => { try { fn() } catch {} }

export function initSound () {
  if (players.jump) return
  setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' }).catch(() => {})
  ;(Object.keys(SOURCES) as Name[]).forEach(name => {
    safe(() => {
      const p = createAudioPlayer(SOURCES[name])
      p.loop = LOOPS.includes(name)
      if (name === 'ride') p.shouldCorrectPitch = false
      players[name] = p
    })
  })
}

const playOnce = (name: Name, volume = 1) => {
  if (muted) return
  const p = players[name]
  if (!p) return
  safe(() => {
    p.volume = volume
    p.seekTo(0)
    p.play()
  })
}

const startLoop = (name: Name, volume: number) => {
  const p = players[name]
  if (!p || muted) return
  safe(() => {
    p.volume = volume
    lastVolume[name] = volume
    if (!looping[name]) { p.seekTo(0); p.play(); looping[name] = true }
  })
}

const stopLoop = (name: Name) => {
  const p = players[name]
  if (!p || !looping[name]) return
  safe(() => p.pause())
  looping[name] = false
}

const setLoopVolume = (name: Name, volume: number) => {
  const p = players[name]
  if (!p || !looping[name]) return
  if (Math.abs((lastVolume[name] ?? -1) - volume) < 0.03) return
  lastVolume[name] = volume
  safe(() => { p.volume = volume })
}

export const playJump = () => playOnce('jump', 0.8)
export const playLand = () => playOnce('land', 0.7)
export const playCrash = () => playOnce('crash', 1)

export function startRide () {
  lastRate = 0
  startLoop('ride', 0.55)
}

export function updateRide (speedRatio: number, onGround: boolean) {
  const volume = onGround ? 0.55 : 0.12
  if (!looping.ride) startLoop('ride', volume)
  else setLoopVolume('ride', volume)
  const rate = Math.max(0.85, Math.min(1.8, 0.85 + (speedRatio - 1) * 0.9))
  const p = players.ride
  if (!p || !looping.ride || Math.abs(rate - lastRate) < 0.04) return
  lastRate = rate
  safe(() => p.setPlaybackRate(rate))
}

export function updateLog (loudness: number) {
  if (loudness > 0.03) {
    startLoop('log', loudness)
    setLoopVolume('log', loudness)
  } else stopLoop('log')
}

export function stopLoops () {
  stopLoop('ride')
  stopLoop('log')
}

export function stopAllSounds () {
  stopLoops()
  safe(() => players.crash?.pause())
  safe(() => players.jump?.pause())
  safe(() => players.land?.pause())
}

export const isMuted = () => muted

export function setMuted (value: boolean) {
  muted = value
  if (value) stopAllSounds()
}
