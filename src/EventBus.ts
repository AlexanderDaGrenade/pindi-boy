import Phaser from 'phaser'

/**
 * Shared EventEmitter bridging React UI ↔ Phaser scenes.
 * Official Phaser + React pattern: emit from either side, listen on the other.
 */
export const EventBus = new Phaser.Events.EventEmitter()

export type GameEvents = {
  'game-ready': []
  'game-over': [{ score: number; coins: number; reason: string }]
  'score-update': [{ score: number; coins: number; speed: number; fuel: number; dents: number }]
  'meme-popup': [{ text: string; duration?: number }]
  'naka-choice': []
  'naka-decision': [{ choice: 'papers' | 'chai' | 'run' }]
  'chase-start': []
  'chase-end': [{ escaped: boolean }]
  'chase-timer': [{ remaining: number }]
  'pause-request': []
  'resume-request': []
  'horn-press': []
  'controls': [{ left: boolean; right: boolean; brake: boolean; horn: boolean }]
  'current-scene': [Phaser.Scene]
}
