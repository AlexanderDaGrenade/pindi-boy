import { GAME_WIDTH } from '../config/gameConfig'

/** First-person road / billboard projection (OutRun-style). */

export const FPS = {
  /** Camera depth factor — larger = flatter perspective */
  camDepth: 100,
  /** World units from center to road edge */
  roadHalfWidth: 1.15,
  /** Horizon Y on screen */
  horizonY: 200,
  /** Bottom of drawable road (above cockpit) */
  roadBottomY: 465,
  /** Max draw distance in world Z */
  maxZ: 200,
  /** Z at which objects hit the player */
  hitZ: 10,
  /** Near-miss / hit lateral windows in world units */
  nearMissLat: 0.38,
  hitLat: 0.3,
  /** Lane centers in world X */
  lanes: [-0.9, -0.3, 0.3, 0.9] as const,
  /** How far player can drift */
  playerXLimit: 1.05,
} as const

export type Projected = {
  x: number
  y: number
  scale: number
  onScreen: boolean
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v))
}

const NEAR_SCALE = FPS.camDepth / (FPS.camDepth + 1)

/** Project world (x, z) into screen space relative to player lateral offset. */
export function project(
  worldX: number,
  worldZ: number,
  playerX: number,
): Projected {
  const z = Math.max(0.8, worldZ)
  const scale = FPS.camDepth / (FPS.camDepth + z)
  const relX = worldX - playerX
  const halfW = roadHalfPx(z)
  const x = GAME_WIDTH / 2 + (relX / FPS.roadHalfWidth) * halfW
  const y =
    FPS.horizonY +
    ((FPS.roadBottomY - FPS.horizonY) * (1 - scale)) / (1 - NEAR_SCALE)
  return {
    x,
    y: clamp(y, FPS.horizonY - 5, FPS.roadBottomY + 30),
    scale: scale * 3.2,
    onScreen: z < FPS.maxZ && x > -100 && x < GAME_WIDTH + 100,
  }
}

export function yForZ(z: number): number {
  const scale = FPS.camDepth / (FPS.camDepth + Math.max(0.8, z))
  return (
    FPS.horizonY +
    ((FPS.roadBottomY - FPS.horizonY) * (1 - scale)) / (1 - NEAR_SCALE)
  )
}

export function roadHalfPx(z: number): number {
  const scale = FPS.camDepth / (FPS.camDepth + Math.max(0.8, z))
  return ((GAME_WIDTH * 0.92) / 2) * (scale / NEAR_SCALE)
}

export function laneWorldX(lane: number): number {
  const i = Math.max(0, Math.min(3, Math.round(lane)))
  return FPS.lanes[i]!
}
