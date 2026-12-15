import Phaser from 'phaser'
import { BootScene } from '../scenes/BootScene'
import { PreloadScene } from '../scenes/PreloadScene'
import { GameScene } from '../scenes/GameScene'

/** Logical game size — portrait 9:16 */
export const GAME_WIDTH = 360
export const GAME_HEIGHT = 640

export const ROAD = {
  /** Lane centers in world X (4 lanes) */
  lanes: [72, 144, 216, 288] as const,
  laneWidth: 72,
  leftEdge: 36,
  rightEdge: 324,
  asphaltLeft: 36,
  asphaltRight: 324,
}

export function createGameConfig(
  parent: HTMLElement,
): Phaser.Types.Core.GameConfig {
  return {
    type: Phaser.AUTO,
    parent,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: '#1a2a1a',
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: GAME_WIDTH,
      height: GAME_HEIGHT,
    },
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false,
      },
    },
    scene: [BootScene, PreloadScene, GameScene],
    input: {
      activePointers: 3,
    },
    fps: {
      target: 60,
      forceSetTimeOut: false,
    },
    render: {
      antialias: true,
      pixelArt: false,
      roundPixels: true,
    },
    audio: {
      disableWebAudio: false,
    },
  }
}
