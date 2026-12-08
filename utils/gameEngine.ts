export type Kind = 'rock' | 'boulder' | 'log'
export type Obstacle = { id: number; x: number; kind: Kind }

export type World = {
  y: number; vy: number
  dist: number
  speed: number
  scroll: number
  wheel: number
  jumpBuffer: number
  gapLeft: number
  nextId: number
  obstacles: Obstacle[]
}
export type Sizes = { W: number; R: number; bikeX: number }

export const STAGE_METRES = 500
export const stageOf = (dist: number) => Math.floor(dist / STAGE_METRES)

export const sizeOf = (kind: Kind, R: number) => {
  if (kind === 'boulder') return { w: 2 * R, h: 2.6 * R }
  if (kind === 'log') return { w: 3.2 * R, h: 1.1 * R }
  return { w: 1.6 * R, h: 1.3 * R }
}

const GRAVITY = 71
const JUMP_SPEED = 25.6

export const createWorld = (W: number): World => ({
  y: 0, vy: 0, dist: 0, speed: W * 0.6, scroll: 0, wheel: 0,
  jumpBuffer: 0, gapLeft: W * 0.9, nextId: 1, obstacles: []
})

export const tap = (w: World) => { w.jumpBuffer = 0.15 }

const randomKind = (): Kind => {
  const r = Math.random()
  return r < 0.4 ? 'rock' : r < 0.7 ? 'log' : 'boulder'
}

export function step (w: World, dt: number, { W, R, bikeX }: Sizes): boolean {
  const target = W * (0.6 + 0.1 * Math.min(stageOf(w.dist), 7))
  w.speed += (target - w.speed) * Math.min(1, dt * 2)

  w.scroll += w.speed * dt
  w.dist += (w.speed * dt) / (R * 0.7)
  w.wheel += ((w.speed * dt) / R) * (180 / Math.PI)

  w.jumpBuffer -= dt
  if (w.jumpBuffer > 0 && w.y === 0) { w.vy = JUMP_SPEED * R; w.jumpBuffer = 0 }
  w.vy -= GRAVITY * R * dt
  w.y += w.vy * dt
  if (w.y <= 0) { w.y = 0; w.vy = 0 }

  w.obstacles.forEach(o => { o.x -= w.speed * dt })
  w.obstacles = w.obstacles.filter(o => o.x + 4 * R > 0)

  w.gapLeft -= w.speed * dt
  if (w.gapLeft <= 0) {
    const kind = randomKind()
    w.obstacles.push({ id: w.nextId++, x: W + 20, kind })
    w.gapLeft = sizeOf(kind, R).w + w.speed * (0.72 + 0.35 + Math.random() * 0.8)
  }

  const bikeL = bikeX + 0.7 * R, bikeR = bikeX + 3.7 * R, bikeBottom = w.y + 0.3 * R
  for (const o of w.obstacles) {
    const s = sizeOf(o.kind, R)
    const hitX = bikeR > o.x + 0.1 * s.w && bikeL < o.x + 0.9 * s.w
    const hitY = bikeBottom < s.h * 0.9
    if (hitX && hitY) return true
  }
  return false
}
