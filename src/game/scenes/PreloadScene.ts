import Phaser from 'phaser'
import { generatePlaceholders } from '../systems/PlaceholderArt'
import { EventBus } from '../../EventBus'

/**
 * Placeholders first so the game is always playable.
 * When you drop real packs into /public/assets/, list their keys in
 * OPTIONAL_IMAGE_KEYS (matching assets.ts) — they override placeholders.
 */
const OPTIONAL_IMAGE_KEYS: { key: string; path: string }[] = [
  // Uncomment / add as you place files:
  // { key: 'bike_player', path: 'assets/sprites/bike_player.png' },
]

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('Preload')
  }

  preload() {
    this.cameras.main.setBackgroundColor('#1a0a2e')
    this.add
      .text(180, 300, 'PINDI BOY RIDER', {
        fontFamily: 'Baloo 2, system-ui',
        fontSize: '22px',
        color: '#ffbe0b',
      })
      .setOrigin(0.5)

    for (const asset of OPTIONAL_IMAGE_KEYS) {
      this.load.image(asset.key, `/${asset.path}`)
    }

    this.load.on('loaderror', (file: Phaser.Loader.File) => {
      console.info(`[assets] ${file.key} missing — placeholder stays`)
    })
  }

  create() {
    generatePlaceholders(this)
    EventBus.emit('game-ready')
    this.scene.start('Game')
  }
}
