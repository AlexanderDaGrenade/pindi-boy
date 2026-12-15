import Phaser from 'phaser'
import { EventBus } from '../../EventBus'
import { useGameStore } from '../../store/gameStore'
import { DIFFICULTY } from '../config/difficulty'
import { GAME_WIDTH, GAME_HEIGHT, ROAD } from '../config/gameConfig'
import { BIKES } from '../data/bikes'
import {
  localize,
  pick,
  NEAR_MISS,
  RARE_POPUPS,
  GAME_OVER_LINES,
  HORN_REACT_MOVE,
  HORN_REACT_BACK,
  NAKA_BANNER,
  CHASE_ESCAPE,
  CHALAN,
  POLICE_CATCH,
  POYON_OIL,
  POYON_GUM,
  PETROL_PRICE,
  ONE_WHEEL,
  LOAD_SHEDDING,
  EID_MODE,
  HORN_ADDICT,
  HELMET_PASS,
  TRUCK_ART,
} from '../data/memes'
import {
  NPC_META,
  NPC_WEIGHTS,
  type NpcType,
  type HazardType,
  type PowerUpType,
} from '../entities/types'
import { hornSystem } from '../systems/HornSystem'
import { hapticHeavy, hapticLight, hapticMedium, hapticNotify } from '../systems/Haptics'
import { tex } from '../systems/PlaceholderArt'

type Controls = { left: boolean; right: boolean; brake: boolean; horn: boolean }

type NpcSprite = Phaser.Physics.Arcade.Sprite & {
  npcType?: NpcType
  lane?: number
  targetX?: number
  relSpeed?: number
  reacting?: boolean
  doorOpen?: boolean
  stopped?: boolean
  stopTimer?: number
  bubble?: Phaser.GameObjects.Text
  artLabel?: Phaser.GameObjects.Text
}

type HazSprite = Phaser.Physics.Arcade.Sprite & { hazardType?: HazardType }
type PupSprite = Phaser.Physics.Arcade.Sprite & { pupType?: PowerUpType }

export class GameScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite
  private brakeLight!: Phaser.GameObjects.Rectangle
  private npcs!: Phaser.Physics.Arcade.Group
  private hazards!: Phaser.Physics.Arcade.Group
  private powerups!: Phaser.Physics.Arcade.Group
  private roadside!: Phaser.GameObjects.Group
  private stripes: Phaser.GameObjects.Rectangle[] = []
  private police: Phaser.Physics.Arcade.Sprite | null = null
  private nakaGroup: Phaser.GameObjects.Container | null = null
  private headlight!: Phaser.GameObjects.Ellipse
  private darkOverlay!: Phaser.GameObjects.Rectangle
  private splashOverlay!: Phaser.GameObjects.Rectangle
  private warningArrow!: Phaser.GameObjects.Text

  private scrollSpeed = DIFFICULTY.baseSpeed
  private targetSpeed = DIFFICULTY.baseSpeed
  private distance = 0
  private score = 0
  private runCoins = 0
  private dents = DIFFICULTY.maxDents
  private fuel = DIFFICULTY.maxFuel
  private invulnUntil = 0
  private turboUntil = 0
  private milkSlowUntil = 0
  private stallUntil = 0
  private hasHelmet = false
  private eidUntil = 0
  private loadShedUntil = 0
  private elapsed = 0
  private spawnAcc = 0
  private coinAcc = 0
  private hazAcc = 0
  private pupAcc = 0
  private nextNakaAt = 0
  private nakaActive = false
  private nakaWaiting = false
  private chaseUntil = 0
  private chasing = false
  private gameOver = false
  private paused = false
  private hornLatched = false
  private nearMissCd = new WeakMap<object, number>()

  private touchControls: Controls = {
    left: false,
    right: false,
    brake: false,
    horn: false,
  }
  private controls: Controls = {
    left: false,
    right: false,
    brake: false,
    horn: false,
  }

  private keys!: {
    left: Phaser.Input.Keyboard.Key
    right: Phaser.Input.Keyboard.Key
    a: Phaser.Input.Keyboard.Key
    d: Phaser.Input.Keyboard.Key
    space: Phaser.Input.Keyboard.Key
    h: Phaser.Input.Keyboard.Key
  }

  constructor() {
    super('Game')
  }

  create() {
    this.resetState()
    this.drawRoad()
    this.createPlayer()
    this.npcs = this.physics.add.group()
    this.hazards = this.physics.add.group()
    this.powerups = this.physics.add.group()
    this.roadside = this.add.group()

    this.darkOverlay = this.add
      .rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0)
      .setDepth(50)
      .setScrollFactor(0)
    this.headlight = this.add
      .ellipse(0, 0, 120, 160, 0xfff3b0, 0)
      .setDepth(51)
      .setBlendMode(Phaser.BlendModes.ADD)
    this.splashOverlay = this.add
      .rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x4cc9f0, 0)
      .setDepth(52)
      .setScrollFactor(0)
    this.warningArrow = this.add
      .text(GAME_WIDTH / 2, 80, '⚠ ▼ WRONG WAY', {
        fontFamily: 'Baloo 2, system-ui',
        fontSize: '18px',
        color: '#ff006e',
        stroke: '#000',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(60)
      .setAlpha(0)

    this.setupInput()
    this.setupCollisions()
    this.bindEvents()

    this.nextNakaAt =
      this.time.now +
      Phaser.Math.Between(DIFFICULTY.nakaIntervalMin, DIFFICULTY.nakaIntervalMax)

    // Schedule ambient events
    this.time.addEvent({
      delay: DIFFICULTY.eidModeIntervalMs,
      loop: true,
      callback: () => this.startEidMode(),
    })

    EventBus.emit('current-scene', this)
    this.emitHud()
  }

  private resetState() {
    this.scrollSpeed = DIFFICULTY.baseSpeed
    this.targetSpeed = DIFFICULTY.baseSpeed
    this.distance = 0
    this.score = 0
    this.runCoins = 0
    this.dents = DIFFICULTY.maxDents
    this.fuel = DIFFICULTY.maxFuel
    this.invulnUntil = 0
    this.turboUntil = 0
    this.milkSlowUntil = 0
    this.stallUntil = 0
    this.hasHelmet = false
    this.eidUntil = 0
    this.loadShedUntil = 0
    this.elapsed = 0
    this.spawnAcc = 0
    this.coinAcc = 0
    this.hazAcc = 0
    this.pupAcc = 0
    this.nakaActive = false
    this.nakaWaiting = false
    this.chasing = false
    this.chaseUntil = 0
    this.gameOver = false
    this.paused = false
    this.hornLatched = false
    this.police = null
    this.nakaGroup = null
    useGameStore.getState().resetRun()
  }

  private drawRoad() {
    // Asphalt
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, 288, GAME_HEIGHT, 0x2b2d42).setDepth(0)
    // Shoulders
    this.add.rectangle(18, GAME_HEIGHT / 2, 36, GAME_HEIGHT, 0x588157).setDepth(0)
    this.add.rectangle(342, GAME_HEIGHT / 2, 36, GAME_HEIGHT, 0x588157).setDepth(0)
    // Edge lines
    this.add.rectangle(40, GAME_HEIGHT / 2, 4, GAME_HEIGHT, 0xffffff).setDepth(1)
    this.add.rectangle(320, GAME_HEIGHT / 2, 4, GAME_HEIGHT, 0xffffff).setDepth(1)

    this.stripes = []
    for (let i = 0; i < 14; i++) {
      for (const lx of [108, 180, 252]) {
        const s = this.add.rectangle(lx, i * 50, 6, 22, 0xf4e285).setDepth(1)
        this.stripes.push(s)
      }
    }
  }

  private createPlayer() {
    const bike = BIKES[useGameStore.getState().selectedBike]
    const key = tex(this, 'bike_player', 'ph_bike')
    this.player = this.physics.add.sprite(ROAD.lanes[1]!, GAME_HEIGHT - 100, key)
    this.player.setDepth(20)
    this.player.setCollideWorldBounds(true)
    this.player.setTint(bike.color)
    const hw = 12 * bike.hitboxScale
    const hh = 20
    this.player.body!.setSize(hw * 2, hh * 2)
    this.player.body!.setOffset(
      (this.player.width - hw * 2) / 2,
      (this.player.height - hh * 2) / 2,
    )

    this.brakeLight = this.add
      .rectangle(this.player.x, this.player.y + 22, 10, 4, 0xff2222, 0)
      .setDepth(21)
  }

  private setupInput() {
    if (this.input.keyboard) {
      this.keys = {
        left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        a: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        d: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        space: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        h: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.H),
      }
    }

    EventBus.on('controls', (c: Controls) => {
      this.touchControls = c
    })
    EventBus.on('horn-press', () => this.doHorn())
    EventBus.on('pause-request', () => this.setPaused(true))
    EventBus.on('resume-request', () => this.setPaused(false))
    EventBus.on('naka-decision', (d: { choice: 'papers' | 'chai' | 'run' }) => {
      this.resolveNaka(d.choice)
    })
  }

  private bindEvents() {
    // Unlock audio on first pointer
    this.input.once('pointerdown', () => hornSystem.unlock())

    this.game.events.on('blur', () => this.setPaused(true))
    this.game.events.on('hidden', () => this.setPaused(true))
  }

  private setupCollisions() {
    this.physics.add.overlap(this.player, this.npcs, (_p, n) => {
      this.onNpcHit(n as NpcSprite)
    })
    this.physics.add.overlap(this.player, this.hazards, (_p, h) => {
      this.onHazardHit(h as HazSprite)
    })
    this.physics.add.overlap(this.player, this.powerups, (_p, p) => {
      this.onPowerUp(p as PupSprite)
    })
  }

  setPaused(v: boolean) {
    if (this.gameOver) return
    this.paused = v
    if (v) {
      this.physics.pause()
      this.scene.pause()
      if (useGameStore.getState().screen === 'playing') {
        useGameStore.getState().setScreen('paused')
      }
    } else {
      this.scene.resume()
      this.physics.resume()
    }
  }

  update(_t: number, dtMs: number) {
    if (this.gameOver || this.paused || this.nakaWaiting) return
    const dt = Math.min(dtMs, 50) / 1000
    this.elapsed += dt

    this.readControls()
    this.updateSpeed(dt)
    this.scrollWorld(dt)
    this.steerPlayer(dt)
    this.updateNpcs(dt)
    this.spawnLogic(dt)
    this.updatePolice(dt)
    this.updateEvents(dt)
    this.checkNearMisses()
    this.updateFuel(dt)
    this.maybeStall(dt)

    this.distance += this.scrollSpeed * dt * 0.05
    this.score = Math.floor(this.distance) + this.runCoins * 5
    this.emitHud()

    if (this.fuel <= 0) {
      this.endGame('Petrol khatam!')
    }
  }

  private readControls() {
    const k = this.keys
    const touch = this.touchControls
    this.controls.left = touch.left || !!(k && (k.left.isDown || k.a.isDown))
    this.controls.right = touch.right || !!(k && (k.right.isDown || k.d.isDown))
    this.controls.brake = touch.brake || !!(k && k.space.isDown)
    const hornDown = touch.horn || !!(k && k.h.isDown)
    if (hornDown && !this.hornLatched) {
      this.hornLatched = true
      // Touch path already emits horn-press; keyboard needs this
      if (!touch.horn) this.doHorn()
    }
    if (!hornDown) this.hornLatched = false
  }

  private updateSpeed(_dt: number) {
    const bike = BIKES[useGameStore.getState().selectedBike]
    let base =
      DIFFICULTY.baseSpeed +
      Math.min(
        DIFFICULTY.maxSpeed - DIFFICULTY.baseSpeed,
        this.elapsed * DIFFICULTY.speedRampPerSec,
      )
    base *= bike.speedMul

    if (this.time.now < this.turboUntil) {
      base *= 1.55
    } else if (this.turboUntil > 0 && this.time.now < this.turboUntil + 1500) {
      // "gum" — speed drops after turbo
      base *= 0.7
    }

    if (this.time.now < this.milkSlowUntil) base *= 0.55
    if (this.time.now < this.stallUntil) base *= 0.1

    this.targetSpeed = base

    if (this.controls.brake) {
      const brakeMul = bike.brakeMul
      this.targetSpeed *= DIFFICULTY.brakeFactor / Math.max(0.5, brakeMul)
      this.brakeLight.setAlpha(1)
      if (Math.random() < 0.08) hornSystem.playScreech(useGameStore.getState().settings.soundVolume)
    } else {
      this.brakeLight.setAlpha(0)
    }

    this.scrollSpeed = Phaser.Math.Linear(
      this.scrollSpeed,
      this.targetSpeed,
      this.controls.brake ? DIFFICULTY.brakeLerp * bike.brakeMul : 0.05,
    )
  }

  private scrollWorld(dt: number) {
    const dy = this.scrollSpeed * dt
    for (const s of this.stripes) {
      s.y += dy
      if (s.y > GAME_HEIGHT + 20) s.y -= 50 * 14
    }
    this.roadside.getChildren().forEach((c) => {
      const o = c as Phaser.GameObjects.Image
      o.y += dy
      if (o.y > GAME_HEIGHT + 40) o.destroy()
    })
  }

  private steerPlayer(_dt: number) {
    const bike = BIKES[useGameStore.getState().selectedBike]
    let vx = 0
    if (this.controls.left) vx -= 220
    if (this.controls.right) vx += 220

    // Tilt layout uses device orientation if available
    if (useGameStore.getState().settings.controlLayout === 'tilt') {
      // React can push left/right via controls; keep as-is
    }

    const body = this.player.body as Phaser.Physics.Arcade.Body
    body.setVelocityX(vx)

    // Lean / tilt
    const targetAngle = Phaser.Math.Clamp(vx / 12, -18, 18)
    this.player.angle = Phaser.Math.Linear(this.player.angle, targetAngle, 0.2)
    this.brakeLight.setPosition(this.player.x, this.player.y + 22)
    this.brakeLight.angle = this.player.angle

    // Magnet coins
    if (bike.magnetRadius > 0) {
      this.powerups.getChildren().forEach((c) => {
        const p = c as PupSprite
        if (!p.active || p.pupType !== 'coin') return
        const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, p.x, p.y)
        if (d < bike.magnetRadius) {
          this.physics.moveToObject(p, this.player, 200)
        }
      })
    }

    // Flash when invulnerable
    if (this.time.now < this.invulnUntil) {
      this.player.setAlpha(Math.sin(this.time.now / 50) > 0 ? 1 : 0.35)
    } else {
      this.player.setAlpha(1)
    }

    // Turbo glow
    if (this.time.now < this.turboUntil) {
      this.player.setTint(0xffd700)
    } else {
      this.player.setTint(bike.color)
    }
  }

  private spawnLogic(dt: number) {
    const t = Math.min(1, this.elapsed / DIFFICULTY.spawnRampSeconds)
    const interval =
      DIFFICULTY.spawnIntervalStart +
      (DIFFICULTY.spawnIntervalMin - DIFFICULTY.spawnIntervalStart) * t

    this.spawnAcc += dt * 1000
    if (this.spawnAcc >= interval) {
      this.spawnAcc = 0
      this.spawnNpc()
    }

    this.coinAcc += dt
    if (this.coinAcc > 1) {
      this.coinAcc = 0
      if (Math.random() < DIFFICULTY.coinChancePerSec) this.spawnPowerUp('coin')
    }

    this.hazAcc += dt
    if (this.hazAcc > 1.2) {
      this.hazAcc = 0
      if (Math.random() < DIFFICULTY.hazardChancePerSec) this.spawnHazard()
    }

    this.pupAcc += dt
    if (this.pupAcc > 2) {
      this.pupAcc = 0
      if (Math.random() < DIFFICULTY.powerUpChancePerSec) {
        const kinds: PowerUpType[] = ['poyon', 'fuel', 'helmet']
        this.spawnPowerUp(pick(kinds))
      }
    }

    // Roadside props occasionally
    if (Math.random() < 0.02) this.spawnRoadside()

    // Naka
    if (!this.nakaActive && !this.chasing && this.time.now >= this.nextNakaAt) {
      this.spawnNaka()
    }

    // Load shedding
    if (
      this.loadShedUntil < this.time.now &&
      Math.random() < (DIFFICULTY.loadSheddingChancePerMin / 60) * dt
    ) {
      this.startLoadShedding()
    }
  }

  private pickNpcType(): NpcType {
    const eid = this.time.now < this.eidUntil
    const bag: NpcType[] = []
    for (const w of NPC_WEIGHTS) {
      const weight = w.weight + (eid && w.eidBoost ? w.eidBoost : 0)
      for (let i = 0; i < weight; i++) bag.push(w.type)
    }
    return pick(bag)
  }

  private spawnNpc() {
    const type = this.pickNpcType()
    const meta = NPC_META[type]
    const lane = Phaser.Math.Between(0, 3)
    const key = tex(this, meta.texture, meta.placeholder)

    // Wrong-way warning
    if (type === 'wrongway') {
      this.warningArrow.setAlpha(1)
      this.cameras.main.shake(200, 0.008)
      this.time.delayedCall(800, () => this.warningArrow.setAlpha(0))
    }

    const y = type === 'wrongway' ? -40 : -60
    const npc = this.npcs.create(ROAD.lanes[lane]!, y, key) as NpcSprite
    npc.npcType = type
    npc.lane = lane
    npc.targetX = ROAD.lanes[lane]!
    npc.relSpeed = meta.speedMul
    npc.reacting = false
    npc.doorOpen = false
    npc.stopped = false
    npc.setDepth(15)
    if (meta.tint) npc.setTint(meta.tint)
    // Recolor variety for cars
    if (type === 'mehran' || type === 'wagon') {
      const tints = [0xffffff, 0xffcccc, 0xccffcc, 0xccccff, 0xffeecc, 0x222222]
      npc.setTint(pick(tints))
    }
    npc.body!.setSize(meta.width * 0.75, meta.height * 0.75)
    npc.body!.setOffset((npc.width - meta.width * 0.75) / 2, (npc.height - meta.height * 0.75) / 2)

    if (type === 'truck') {
      npc.artLabel = this.add
        .text(npc.x, npc.y + 20, localize(pick(TRUCK_ART), useGameStore.getState().settings.language), {
          fontFamily: 'Baloo 2, system-ui',
          fontSize: '9px',
          color: '#ffbe0b',
          stroke: '#000',
          strokeThickness: 2,
        })
        .setOrigin(0.5)
        .setDepth(16)
    }

    if (type === 'onewheel') {
      this.meme(localize(ONE_WHEEL, useGameStore.getState().settings.language))
    }
  }

  private spawnHazard() {
    const types: HazardType[] = ['speedbreaker', 'pothole', 'gutter', 'puddle']
    const type = pick(types)
    const map: Record<HazardType, string> = {
      speedbreaker: 'ph_speedbreaker',
      pothole: 'ph_pothole',
      gutter: 'ph_gutter',
      puddle: 'ph_puddle',
    }
    const lane = type === 'speedbreaker' ? 1.5 : Phaser.Math.Between(0, 3)
    const x =
      type === 'speedbreaker'
        ? GAME_WIDTH / 2
        : ROAD.lanes[lane as number] ?? ROAD.lanes[1]!
    const h = this.hazards.create(x, -30, map[type]) as HazSprite
    h.hazardType = type
    h.setDepth(5)
    h.body!.setSize(h.width * 0.8, h.height * 0.7)
  }

  private spawnPowerUp(type: PowerUpType) {
    const map: Record<PowerUpType, { real: string; ph: string }> = {
      poyon: { real: 'poyon_oil', ph: 'ph_poyon' },
      fuel: { real: 'fuel', ph: 'ph_fuel' },
      coin: { real: 'coin', ph: 'ph_coin' },
      helmet: { real: 'helmet', ph: 'ph_helmet' },
    }
    const m = map[type]
    const lane = Phaser.Math.Between(0, 3)
    const p = this.powerups.create(
      ROAD.lanes[lane]!,
      -30,
      tex(this, m.real, m.ph),
    ) as PupSprite
    p.pupType = type
    p.setDepth(10)
    p.body!.setSize(p.width * 0.8, p.height * 0.8)
  }

  private spawnRoadside() {
    const left = Math.random() < 0.5
    const props = ['ph_dhaba', 'ph_thela', 'ph_billboard', 'ph_pole']
    const key = pick(props)
    const x = left ? 16 : 344
    const img = this.add.image(x, -40, key).setDepth(2)
    this.roadside.add(img)
  }

  private updateNpcs(dt: number) {
    const dyBase = this.scrollSpeed * dt
    this.npcs.getChildren().forEach((c) => {
      const npc = c as NpcSprite
      if (!npc.active) return

      let rel = (npc.relSpeed ?? 0.5) * this.scrollSpeed
      if (npc.npcType === 'wrongway') {
        // Comes toward player
        npc.y += dyBase + rel * dt * 1.2
      } else if (npc.stopped) {
        npc.y += dyBase
        npc.stopTimer = (npc.stopTimer ?? 0) - dt
        if ((npc.stopTimer ?? 0) <= 0) npc.stopped = false
      } else {
        // Relative: slower NPCs appear to move down faster
        npc.y += dyBase - rel * dt * 0.35
      }

      // Behaviors
      this.npcBehavior(npc, dt)

      if (npc.artLabel) {
        npc.artLabel.setPosition(npc.x, npc.y + 24)
      }
      if (npc.bubble) {
        npc.bubble.setPosition(npc.x, npc.y - 30)
      }

      // Truck pressure horn when behind player
      if (
        npc.npcType === 'truck' &&
        npc.y > this.player.y + 40 &&
        npc.y < this.player.y + 120 &&
        Math.abs(npc.x - this.player.x) < 60 &&
        Math.random() < 0.01
      ) {
        hornSystem.play('truck', useGameStore.getState().settings.soundVolume)
      }

      if (npc.y > GAME_HEIGHT + 80 || npc.y < -120) {
        npc.bubble?.destroy()
        npc.artLabel?.destroy()
        npc.destroy()
      }
    })

    this.hazards.getChildren().forEach((c) => {
      const h = c as HazSprite
      h.y += dyBase
      if (h.y > GAME_HEIGHT + 40) h.destroy()
    })

    this.powerups.getChildren().forEach((c) => {
      const p = c as PupSprite
      p.y += dyBase
      if (p.y > GAME_HEIGHT + 40) p.destroy()
    })

    if (this.nakaGroup) {
      this.nakaGroup.y += dyBase
      if (this.nakaGroup.y > GAME_HEIGHT + 100) {
        this.nakaGroup.destroy()
        this.nakaGroup = null
        this.nakaActive = false
      } else if (
        !this.nakaWaiting &&
        this.nakaGroup.y > this.player.y - 40 &&
        this.nakaGroup.y < this.player.y + 40
      ) {
        this.hitNaka()
      }
    }
  }

  private npcBehavior(npc: NpcSprite, dt: number) {
    const type = npc.npcType
    if (!type) return

    // Drift between lanes — no discipline
    if (!npc.reacting && Math.random() < 0.003) {
      const nl = Phaser.Math.Clamp((npc.lane ?? 1) + (Math.random() < 0.5 ? -1 : 1), 0, 3)
      npc.lane = nl
      npc.targetX = ROAD.lanes[nl]
    }

    if (type === 'rickshaw' && Math.random() < 0.004) {
      npc.stopped = true
      npc.stopTimer = 1.2 + Math.random()
    }
    if (type === 'mehran' && Math.random() < 0.002 && !npc.doorOpen) {
      npc.doorOpen = true
      npc.setScale(1.15, 1)
      this.time.delayedCall(1500, () => {
        if (npc.active) {
          npc.doorOpen = false
          npc.setScale(1)
        }
      })
    }
    if (type === 'wagon' && Math.random() < 0.003) {
      const nl = Phaser.Math.Between(0, 3)
      npc.lane = nl
      npc.targetX = ROAD.lanes[nl]
      npc.stopped = true
      npc.stopTimer = 1.5
    }
    if (type === 'onewheel') {
      npc.x += Math.sin(this.time.now / 120 + npc.y) * 40 * dt
      npc.angle = Math.sin(this.time.now / 100) * 25
    }
    if (type === 'goat') {
      npc.x += Math.sin(this.time.now / 400) * 30 * dt
    }

    if (npc.targetX != null) {
      npc.x = Phaser.Math.Linear(npc.x, npc.targetX, 0.04)
    }
  }

  private doHorn() {
    if (this.gameOver || this.paused) return
    hornSystem.unlock()
    const store = useGameStore.getState()
    const { hornAddict } = hornSystem.playRandom(
      store.settings.soundVolume,
      store.unlockedHorns,
    )
    void hapticLight()

    if (hornAddict) {
      hornSystem.playWhistle(store.settings.soundVolume)
      store.addAchievement('horn_addict')
      this.meme(localize(HORN_ADDICT, store.settings.language))
    }

    // NPC reactions in range
    this.npcs.getChildren().forEach((c) => {
      const npc = c as NpcSprite
      if (!npc.active || !npc.npcType) return
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, npc.x, npc.y)
      if (d > 140) return
      const meta = NPC_META[npc.npcType]
      if (meta.ignoresHorn) return

      let roll = Math.random()
      if (meta.alwaysHonkBack) roll = 0.95 // trucks always honk back

      if (roll < 0.6) {
        // Move aside
        const dir = npc.x < this.player.x ? -1 : 1
        const nl = Phaser.Math.Clamp((npc.lane ?? 1) + dir, 0, 3)
        npc.lane = nl
        npc.targetX = ROAD.lanes[nl]
        npc.reacting = true
        this.showBubble(npc, localize(pick(HORN_REACT_MOVE), store.settings.language))
        this.time.delayedCall(800, () => {
          npc.reacting = false
        })
      } else if (roll < 0.9) {
        // Ignore
      } else {
        // Honk back
        hornSystem.play(
          npc.npcType === 'truck' ? 'truck' : 'rickshaw',
          store.settings.soundVolume,
        )
        this.showBubble(npc, localize(pick(HORN_REACT_BACK), store.settings.language))
      }
    })
  }

  private showBubble(npc: NpcSprite, text: string) {
    npc.bubble?.destroy()
    npc.bubble = this.add
      .text(npc.x, npc.y - 30, text, {
        fontFamily: 'Baloo 2, system-ui',
        fontSize: '11px',
        color: '#fff',
        backgroundColor: '#000000aa',
        padding: { x: 4, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(30)
    this.time.delayedCall(1200, () => {
      npc.bubble?.destroy()
      npc.bubble = undefined
    })
  }

  private onNpcHit(npc: NpcSprite) {
    if (this.time.now < this.invulnUntil || this.gameOver) return
    if (npc.npcType === 'doodh') {
      this.milkSlowUntil = this.time.now + 2500
      this.splashOverlay.setAlpha(0.45)
      this.tweens.add({
        targets: this.splashOverlay,
        alpha: 0,
        duration: 800,
      })
      // Still costs a dent
    }
    this.takeDent()
  }

  private onHazardHit(h: HazSprite) {
    if (!h.active || this.gameOver) return
    const type = h.hazardType
    if (type === 'speedbreaker') {
      this.player.y -= 8
      this.cameras.main.shake(100, 0.01)
      this.scrollSpeed *= 0.85
      h.destroy()
    } else if (type === 'pothole') {
      this.tweens.add({
        targets: this.player,
        angle: this.player.angle + 15,
        yoyo: true,
        duration: 120,
        repeat: 2,
      })
      h.destroy()
    } else if (type === 'gutter') {
      if (this.time.now >= this.invulnUntil) this.takeDent()
      h.destroy()
    } else if (type === 'puddle') {
      this.splashOverlay.setFillStyle(0x4cc9f0, 0.35)
      this.splashOverlay.setAlpha(0.35)
      this.tweens.add({ targets: this.splashOverlay, alpha: 0, duration: 600 })
      h.destroy()
    }
  }

  private onPowerUp(p: PupSprite) {
    if (!p.active) return
    const lang = useGameStore.getState().settings.language
    switch (p.pupType) {
      case 'coin':
        this.runCoins += 1
        void hapticLight()
        break
      case 'poyon':
        this.turboUntil = this.time.now + 5000
        this.meme(localize(POYON_OIL, lang))
        this.time.delayedCall(5000, () => {
          this.meme(localize(POYON_GUM, lang))
        })
        void hapticMedium()
        break
      case 'fuel':
        this.fuel = Math.min(DIFFICULTY.maxFuel, this.fuel + 40)
        useGameStore.getState().bumpPetrolPrice()
        this.meme(
          `${localize(PETROL_PRICE, lang)} Rs.${useGameStore.getState().petrolPrice}`,
        )
        break
      case 'helmet':
        this.hasHelmet = true
        break
    }
    p.destroy()
  }

  private takeDent() {
    this.dents -= 1
    this.invulnUntil = this.time.now + DIFFICULTY.invulnMs
    this.cameras.main.shake(250, 0.02)
    hornSystem.playCrash(useGameStore.getState().settings.soundVolume)
    void hapticHeavy()
    if (this.dents <= 0) {
      this.endGame('Crash!')
    }
  }

  private checkNearMisses() {
    this.npcs.getChildren().forEach((c) => {
      const npc = c as NpcSprite
      if (!npc.active) return
      const dx = Math.abs(npc.x - this.player.x)
      const dy = Math.abs(npc.y - this.player.y)
      if (dy < 40 && dx > 18 && dx < DIFFICULTY.nearMissPx) {
        const last = this.nearMissCd.get(npc) ?? 0
        if (this.time.now - last > 1500) {
          this.nearMissCd.set(npc, this.time.now)
          this.score += DIFFICULTY.nearMissBonus
          const lang = useGameStore.getState().settings.language
          let line = localize(pick(NEAR_MISS), lang)
          if (Math.random() < 0.08) line = localize(pick(RARE_POPUPS), lang)
          this.meme(line)
        }
      }
    })
  }

  private updateFuel(dt: number) {
    const drain =
      DIFFICULTY.fuelDrainPerSec * (this.scrollSpeed / DIFFICULTY.baseSpeed) * dt
    this.fuel = Math.max(0, this.fuel - drain)
  }

  private maybeStall(dt: number) {
    const bike = BIKES[useGameStore.getState().selectedBike]
    if (bike.stallChancePerSec > 0 && Math.random() < bike.stallChancePerSec * dt) {
      this.stallUntil = this.time.now + 1000
      this.meme('Engine stall!')
    }
  }

  private spawnNaka() {
    this.nakaActive = true
    const lang = useGameStore.getState().settings.language
    this.meme(localize(NAKA_BANNER, lang), 2500)

    const container = this.add.container(GAME_WIDTH / 2, -80)
    const barrier = this.add.rectangle(0, 0, 260, 10, 0xffcc00)
    const coneL = this.add.image(-100, 10, 'ph_cone')
    const coneR = this.add.image(100, 10, 'ph_cone')
    const sign = this.add
      .text(0, -24, 'POLICE NAKA', {
        fontFamily: 'Baloo 2, system-ui',
        fontSize: '14px',
        color: '#fff',
        backgroundColor: '#c1121f',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5)
    container.add([barrier, coneL, coneR, sign])
    container.setDepth(12)
    this.nakaGroup = container
  }

  private hitNaka() {
    if (this.hasHelmet) {
      const lang = useGameStore.getState().settings.language
      this.meme(localize(HELMET_PASS, lang))
      this.hasHelmet = false
      this.nakaGroup?.destroy()
      this.nakaGroup = null
      this.nakaActive = false
      this.scheduleNextNaka()
      return
    }

    // Brake + slow = stop for choices; else chase
    if (this.controls.brake && this.scrollSpeed < DIFFICULTY.baseSpeed * 0.6) {
      this.nakaWaiting = true
      this.physics.pause()
      useGameStore.getState().setScreen('naka')
      EventBus.emit('naka-choice')
    } else {
      this.startChase()
    }
  }

  private resolveNaka(choice: 'papers' | 'chai' | 'run') {
    this.nakaWaiting = false
    this.physics.resume()
    useGameStore.getState().setScreen('playing')
    this.nakaGroup?.destroy()
    this.nakaGroup = null
    this.nakaActive = false

    if (choice === 'papers') {
      // Lose 3s — freeze briefly
      this.paused = true
      this.time.delayedCall(3000, () => {
        this.paused = false
        this.scheduleNextNaka()
      })
      this.meme('Kaghaz check…')
    } else if (choice === 'chai') {
      if (this.runCoins >= 20) {
        this.runCoins -= 20
      } else {
        useGameStore.getState().spendCoins(20)
      }
      this.meme('Chai pani OK — jao!')
      this.scheduleNextNaka()
    } else {
      this.startChase()
    }
  }

  private startChase() {
    this.nakaGroup?.destroy()
    this.nakaGroup = null
    this.nakaActive = false
    this.chasing = true
    this.chaseUntil = this.time.now + DIFFICULTY.chaseEscapeMs
    const key = tex(this, 'police_bike', 'ph_police')
    this.police = this.physics.add.sprite(this.player.x, GAME_HEIGHT + 40, key)
    this.police.setDepth(18)
    EventBus.emit('chase-start')
    hornSystem.playSiren(useGameStore.getState().settings.soundVolume, 1.5)
    void hapticNotify()
  }

  private updatePolice(dt: number) {
    if (!this.chasing || !this.police) return

    const crowded = this.npcs.getChildren().filter((c) => {
      const n = c as NpcSprite
      return n.active && n.y > GAME_HEIGHT * 0.4
    }).length

    const closeRate = crowded > 4 ? 25 : 55
    const targetY = this.player.y + 70
    this.police.y = Phaser.Math.Linear(this.police.y, targetY, closeRate * dt * 0.01)
    this.police.x = Phaser.Math.Linear(this.police.x, this.player.x, 0.04)

    // Flashing lights
    this.police.setTint(Math.floor(this.time.now / 150) % 2 === 0 ? 0xff0000 : 0x0066ff)

    if (Math.random() < 0.02) {
      hornSystem.playSiren(useGameStore.getState().settings.soundVolume * 0.5, 0.4)
    }

    const remaining = Math.max(0, (this.chaseUntil - this.time.now) / 1000)
    EventBus.emit('chase-timer', { remaining })

    if (this.police.y - this.player.y < DIFFICULTY.policeCatchDistance) {
      this.catchPlayer()
      return
    }

    if (this.time.now >= this.chaseUntil) {
      this.escapeChase()
    }
  }

  private catchPlayer() {
    const lang = useGameStore.getState().settings.language
    this.meme(localize(CHALAN, lang), 2000)
    this.meme(localize(POLICE_CATCH, lang), 2000)
    this.runCoins = Math.max(0, this.runCoins - 50)
    useGameStore.getState().spendCoins(Math.min(50, useGameStore.getState().totalCoins))
    this.police?.destroy()
    this.police = null
    this.chasing = false
    EventBus.emit('chase-end', { escaped: false })
    this.takeDent()
    this.scheduleNextNaka()
  }

  private escapeChase() {
    const lang = useGameStore.getState().settings.language
    this.meme(localize(CHASE_ESCAPE, lang))
    this.police?.destroy()
    this.police = null
    this.chasing = false
    EventBus.emit('chase-end', { escaped: true })
    this.scheduleNextNaka()
  }

  private scheduleNextNaka() {
    this.nextNakaAt =
      this.time.now +
      Phaser.Math.Between(DIFFICULTY.nakaIntervalMin, DIFFICULTY.nakaIntervalMax)
  }

  private startEidMode() {
    this.eidUntil = this.time.now + DIFFICULTY.eidModeDurationMs
    this.meme(localize(EID_MODE, useGameStore.getState().settings.language), 2500)
  }

  private startLoadShedding() {
    this.loadShedUntil = this.time.now + DIFFICULTY.loadSheddingDurationMs
    this.meme(localize(LOAD_SHEDDING, useGameStore.getState().settings.language))
    this.darkOverlay.setAlpha(0.85)
    this.headlight.setAlpha(0.35)
  }

  private updateEvents(_dt: number) {
    if (this.time.now < this.loadShedUntil) {
      this.headlight.setPosition(this.player.x, this.player.y - 40)
    } else {
      this.darkOverlay.setAlpha(0)
      this.headlight.setAlpha(0)
    }
  }

  private meme(text: string, duration = 1600) {
    EventBus.emit('meme-popup', { text, duration })
    // Also show in-canvas for clarity
    const t = this.add
      .text(GAME_WIDTH / 2, 140, text, {
        fontFamily: 'Baloo 2, system-ui',
        fontSize: '16px',
        color: '#ffbe0b',
        stroke: '#1a0a2e',
        strokeThickness: 5,
        align: 'center',
        wordWrap: { width: 300 },
      })
      .setOrigin(0.5)
      .setDepth(70)
      .setScrollFactor(0)
    this.tweens.add({
      targets: t,
      y: 110,
      alpha: 0,
      duration,
      onComplete: () => t.destroy(),
    })
  }

  private emitHud() {
    const speedKmh = Math.round(this.scrollSpeed * 0.35)
    useGameStore.getState().patchRun({
      score: this.score,
      coins: this.runCoins,
      speedKmh,
      fuel: this.fuel,
      dents: this.dents,
      chaseRemaining: this.chasing
        ? Math.max(0, (this.chaseUntil - this.time.now) / 1000)
        : null,
      hasHelmet: this.hasHelmet,
      turboActive: this.time.now < this.turboUntil,
    })
    EventBus.emit('score-update', {
      score: this.score,
      coins: this.runCoins,
      speed: speedKmh,
      fuel: this.fuel,
      dents: this.dents,
    })
  }

  private endGame(_reason: string) {
    if (this.gameOver) return
    this.gameOver = true
    this.physics.pause()
    const store = useGameStore.getState()
    const lang = store.settings.language
    const line = localize(pick(GAME_OVER_LINES), lang)
    store.setLastGameOverLine(line)
    store.setLastScore(this.score)
    store.setBestIfHigher(this.score)
    store.addCoins(this.runCoins)
    EventBus.emit('game-over', { score: this.score, coins: this.runCoins, reason: line })
    store.setScreen('gameover')
  }

  shutdown() {
    EventBus.off('controls')
    EventBus.off('horn-press')
    EventBus.off('pause-request')
    EventBus.off('resume-request')
    EventBus.off('naka-decision')
  }
}
