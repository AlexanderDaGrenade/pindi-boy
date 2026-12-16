import type Phaser from 'phaser'

/** Generate textured placeholders so the game is playable with zero image files. */

function makeTexture(
  scene: Phaser.Scene,
  key: string,
  w: number,
  h: number,
  draw: (g: Phaser.GameObjects.Graphics) => void,
) {
  if (scene.textures.exists(key)) return
  const g = scene.make.graphics({ x: 0, y: 0 })
  draw(g)
  g.generateTexture(key, w, h)
  g.destroy()
}

export function generatePlaceholders(scene: Phaser.Scene) {
  // Road stripe
  makeTexture(scene, 'road_stripe', 8, 32, (g) => {
    g.fillStyle(0xf4e285, 1)
    g.fillRect(0, 0, 8, 20)
  })

  // Player bike (top-down)
  makeTexture(scene, 'ph_bike', 28, 48, (g) => {
    g.fillStyle(0xe63946, 1)
    g.fillRoundedRect(6, 4, 16, 40, 4)
    g.fillStyle(0x222222, 1)
    g.fillRect(4, 8, 4, 10)
    g.fillRect(20, 8, 4, 10)
    g.fillRect(4, 32, 4, 10)
    g.fillRect(20, 32, 4, 10)
    g.fillStyle(0x111111, 1)
    g.fillRect(10, 6, 8, 6) // headlight
    g.fillStyle(0xff4444, 1)
    g.fillRect(10, 40, 8, 4) // brake light
    g.fillStyle(0xffcc88, 1)
    g.fillCircle(14, 18, 5) // rider helmet
  })

  // Rickshaw / Qingqi
  makeTexture(scene, 'ph_rickshaw', 40, 44, (g) => {
    g.fillStyle(0xffcc00, 1)
    g.fillRoundedRect(4, 2, 32, 40, 3)
    g.fillStyle(0x333333, 1)
    g.fillRect(8, 8, 24, 16)
    g.fillStyle(0x222222, 1)
    g.fillCircle(10, 38, 5)
    g.fillCircle(30, 38, 5)
    g.fillCircle(20, 6, 4)
  })

  // Mehran / Alto
  makeTexture(scene, 'ph_mehran', 36, 56, (g) => {
    g.fillStyle(0xffffff, 1)
    g.fillRoundedRect(4, 2, 28, 52, 5)
    g.fillStyle(0x88ccee, 1)
    g.fillRect(8, 10, 20, 12)
    g.fillRect(8, 32, 20, 10)
    g.fillStyle(0x222222, 1)
    g.fillRect(2, 12, 4, 12)
    g.fillRect(30, 12, 4, 12)
  })

  // Decorated truck
  makeTexture(scene, 'ph_truck', 52, 80, (g) => {
    g.fillStyle(0x1d3557, 1)
    g.fillRoundedRect(4, 2, 44, 76, 3)
    // truck art stripes
    g.fillStyle(0xff006e, 1)
    g.fillRect(8, 10, 36, 6)
    g.fillStyle(0xffbe0b, 1)
    g.fillRect(8, 20, 36, 6)
    g.fillStyle(0x3a86ff, 1)
    g.fillRect(8, 30, 36, 6)
    g.fillStyle(0x06d6a0, 1)
    g.fillRect(8, 40, 36, 6)
    g.fillStyle(0xff006e, 1)
    g.fillTriangle(26, 50, 14, 68, 38, 68)
    g.fillStyle(0xeeeeee, 1)
    g.fillRect(10, 4, 32, 8)
  })

  // Wagon / Hiace
  makeTexture(scene, 'ph_wagon', 44, 70, (g) => {
    g.fillStyle(0xffffff, 1)
    g.fillRoundedRect(4, 2, 36, 66, 4)
    g.fillStyle(0x2266aa, 1)
    g.fillRect(4, 2, 36, 14)
    g.fillStyle(0x88ccee, 1)
    g.fillRect(8, 20, 28, 18)
    g.fillRect(8, 42, 28, 12)
  })

  // Donkey cart
  makeTexture(scene, 'ph_donkey', 40, 50, (g) => {
    g.fillStyle(0x8b5a2b, 1)
    g.fillRect(8, 20, 24, 20)
    g.fillStyle(0xc4a484, 1)
    g.fillEllipse(20, 12, 22, 16)
    g.fillStyle(0x222222, 1)
    g.fillCircle(8, 42, 6)
    g.fillCircle(32, 42, 6)
    g.fillStyle(0x111111, 1)
    g.fillCircle(12, 8, 2)
    g.fillCircle(28, 8, 2)
  })

  // Wrong-way bike
  makeTexture(scene, 'ph_wrongway', 24, 44, (g) => {
    g.fillStyle(0xff00ff, 1)
    g.fillRoundedRect(4, 2, 16, 40, 3)
    g.fillStyle(0xffff00, 1)
    g.fillRect(8, 36, 8, 4)
  })

  // One-wheel boy
  makeTexture(scene, 'ph_onewheel', 26, 50, (g) => {
    g.fillStyle(0x00bbf9, 1)
    g.fillRoundedRect(6, 0, 14, 36, 3)
    g.fillStyle(0x222222, 1)
    g.fillCircle(13, 42, 8)
    g.fillStyle(0xffcc88, 1)
    g.fillCircle(13, 10, 5)
  })

  // Doodh wala
  makeTexture(scene, 'ph_doodh', 30, 48, (g) => {
    g.fillStyle(0x2d6a4f, 1)
    g.fillRoundedRect(6, 4, 18, 40, 3)
    g.fillStyle(0xffffff, 1)
    g.fillRect(2, 16, 8, 14)
    g.fillRect(20, 16, 8, 14)
  })

  // Goat
  makeTexture(scene, 'ph_goat', 36, 24, (g) => {
    g.fillStyle(0xd4a373, 1)
    g.fillEllipse(18, 14, 28, 14)
    g.fillStyle(0xc48a5a, 1)
    g.fillCircle(30, 10, 6)
    g.fillStyle(0x222222, 1)
    g.fillRect(32, 4, 2, 6)
  })

  // Police bike
  makeTexture(scene, 'ph_police', 28, 48, (g) => {
    g.fillStyle(0x1b263b, 1)
    g.fillRoundedRect(6, 4, 16, 40, 4)
    g.fillStyle(0xff0000, 1)
    g.fillRect(8, 6, 6, 4)
    g.fillStyle(0x0066ff, 1)
    g.fillRect(14, 6, 6, 4)
    g.fillStyle(0xffffff, 1)
    g.fillCircle(14, 18, 5)
  })

  // Hazards
  makeTexture(scene, 'ph_speedbreaker', 64, 12, (g) => {
    g.fillStyle(0xffcc00, 1)
    g.fillRect(0, 2, 64, 8)
    g.fillStyle(0x111111, 1)
    for (let i = 0; i < 8; i++) g.fillRect(i * 8, 2, 4, 8)
  })

  makeTexture(scene, 'ph_pothole', 28, 20, (g) => {
    g.fillStyle(0x222222, 1)
    g.fillEllipse(14, 10, 26, 18)
    g.fillStyle(0x111111, 1)
    g.fillEllipse(14, 10, 16, 10)
  })

  makeTexture(scene, 'ph_gutter', 40, 16, (g) => {
    g.fillStyle(0x0a1628, 1)
    g.fillRect(0, 0, 40, 16)
    g.fillStyle(0x3d5a80, 0.6)
    g.fillRect(2, 2, 36, 12)
  })

  makeTexture(scene, 'ph_puddle', 36, 24, (g) => {
    g.fillStyle(0x4cc9f0, 0.7)
    g.fillEllipse(18, 12, 34, 22)
  })

  // Power-ups
  makeTexture(scene, 'ph_poyon', 22, 32, (g) => {
    g.fillStyle(0xffd700, 1)
    g.fillRoundedRect(4, 6, 14, 24, 2)
    g.fillStyle(0xffaa00, 1)
    g.fillRect(6, 0, 10, 8)
    g.fillStyle(0x8b0000, 1)
    g.fillRect(7, 12, 8, 10)
  })

  makeTexture(scene, 'ph_fuel', 24, 28, (g) => {
    g.fillStyle(0xef476f, 1)
    g.fillRoundedRect(4, 4, 16, 22, 3)
    g.fillStyle(0xffffff, 1)
    g.fillRect(8, 8, 8, 10)
    g.fillStyle(0x222222, 1)
    g.fillRect(18, 8, 4, 8)
  })

  makeTexture(scene, 'ph_coin', 18, 18, (g) => {
    g.fillStyle(0xffd60a, 1)
    g.fillCircle(9, 9, 9)
    g.fillStyle(0xf4a261, 1)
    g.fillCircle(9, 9, 6)
  })

  makeTexture(scene, 'ph_helmet', 22, 20, (g) => {
    g.fillStyle(0xffffff, 1)
    g.fillEllipse(11, 12, 20, 16)
    g.fillStyle(0xe63946, 1)
    g.fillRect(2, 8, 18, 4)
  })

  // Roadside props
  makeTexture(scene, 'ph_dhaba', 40, 36, (g) => {
    g.fillStyle(0xffb703, 1)
    g.fillRect(4, 12, 32, 24)
    g.fillStyle(0xd62828, 1)
    g.fillTriangle(0, 14, 20, 0, 40, 14)
  })

  makeTexture(scene, 'ph_thela', 32, 28, (g) => {
    g.fillStyle(0xfb8500, 1)
    g.fillRect(4, 8, 24, 16)
    g.fillStyle(0x023047, 1)
    g.fillCircle(8, 24, 4)
    g.fillCircle(24, 24, 4)
  })

  makeTexture(scene, 'ph_billboard', 48, 36, (g) => {
    g.fillStyle(0x8338ec, 1)
    g.fillRect(2, 2, 44, 28)
    g.fillStyle(0x222222, 1)
    g.fillRect(22, 30, 4, 6)
  })

  makeTexture(scene, 'ph_pole', 10, 48, (g) => {
    g.fillStyle(0x6c757d, 1)
    g.fillRect(3, 0, 4, 48)
    g.lineStyle(1, 0x212529, 1)
    g.lineBetween(0, 8, 10, 20)
    g.lineBetween(10, 12, 0, 28)
    g.lineBetween(0, 24, 10, 40)
  })

  makeTexture(scene, 'ph_cone', 16, 20, (g) => {
    g.fillStyle(0xff6b00, 1)
    g.fillTriangle(8, 0, 0, 20, 16, 20)
    g.fillStyle(0xffffff, 1)
    g.fillRect(4, 10, 8, 3)
  })

  // Milk splash particle
  makeTexture(scene, 'ph_splash', 12, 12, (g) => {
    g.fillStyle(0xffffff, 0.9)
    g.fillCircle(6, 6, 6)
  })

  // First-person cockpit — handlebars, tank, mirrors, hands
  makeTexture(scene, 'ph_cockpit', 360, 200, (g) => {
    // Lower fairing / tank
    g.fillStyle(0x1a0a2e, 1)
    g.fillRect(0, 120, 360, 80)
    g.fillStyle(0xe63946, 1)
    g.fillTriangle(40, 200, 180, 90, 320, 200)
    g.fillStyle(0xc1121f, 1)
    g.fillEllipse(180, 150, 140, 60)

    // Handlebar tube
    g.lineStyle(10, 0x222222, 1)
    g.lineBetween(50, 100, 310, 100)
    g.lineStyle(6, 0x444444, 1)
    g.lineBetween(50, 100, 310, 100)

    // Grips
    g.fillStyle(0x111111, 1)
    g.fillRoundedRect(30, 88, 36, 24, 6)
    g.fillRoundedRect(294, 88, 36, 24, 6)

    // Mirrors
    g.fillStyle(0x333333, 1)
    g.fillRect(48, 48, 6, 40)
    g.fillRect(306, 48, 6, 40)
    g.fillStyle(0x88ccee, 0.85)
    g.fillRoundedRect(20, 40, 36, 28, 4)
    g.fillRoundedRect(304, 40, 36, 28, 4)

    // Hands
    g.fillStyle(0xffcc88, 1)
    g.fillEllipse(48, 108, 28, 18)
    g.fillEllipse(312, 108, 28, 18)

    // Speedo pod
    g.fillStyle(0x222222, 1)
    g.fillRoundedRect(150, 55, 60, 40, 8)
    g.fillStyle(0x06d6a0, 1)
    g.fillCircle(180, 75, 14)
    g.fillStyle(0x111111, 1)
    g.fillCircle(180, 75, 10)

    // Brake lever glow slot (right)
    g.fillStyle(0xff4444, 0.35)
    g.fillRect(270, 92, 30, 6)
  })

  // Mirror flash / brake light indicator for cockpit
  makeTexture(scene, 'ph_brake_glow', 40, 10, (g) => {
    g.fillStyle(0xff2222, 1)
    g.fillRoundedRect(0, 0, 40, 10, 3)
  })
}

/** Map logical entity type → texture key (real asset key if loaded, else placeholder). */
export function tex(
  scene: Phaser.Scene,
  realKey: string,
  placeholderKey: string,
): string {
  return scene.textures.exists(realKey) ? realKey : placeholderKey
}
