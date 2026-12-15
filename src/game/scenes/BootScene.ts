import Phaser from 'phaser'

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot')
  }

  preload() {
    // Tiny boot — real loading in Preload
  }

  create() {
    this.scene.start('Preload')
  }
}
