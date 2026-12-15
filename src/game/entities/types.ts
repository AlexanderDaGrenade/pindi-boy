export type NpcType =
  | 'rickshaw'
  | 'mehran'
  | 'truck'
  | 'wagon'
  | 'donkey'
  | 'wrongway'
  | 'onewheel'
  | 'doodh'
  | 'goat'

export type HazardType = 'speedbreaker' | 'pothole' | 'gutter' | 'puddle'

export type PowerUpType = 'poyon' | 'fuel' | 'coin' | 'helmet'

export type NpcBehavior =
  | 'swerve'
  | 'sudden_stop'
  | 'door_open'
  | 'slow_wide'
  | 'aggressive_cut'
  | 'ignore_horn'
  | 'wrong_way'
  | 'wheelie'
  | 'milk_splash'
  | 'cross'

export const NPC_WEIGHTS: { type: NpcType; weight: number; eidBoost?: number }[] = [
  { type: 'rickshaw', weight: 18 },
  { type: 'mehran', weight: 22 },
  { type: 'truck', weight: 10 },
  { type: 'wagon', weight: 12 },
  { type: 'donkey', weight: 8 },
  { type: 'wrongway', weight: 5 },
  { type: 'onewheel', weight: 7 },
  { type: 'doodh', weight: 8 },
  { type: 'goat', weight: 5, eidBoost: 25 },
]

export const NPC_META: Record<
  NpcType,
  {
    texture: string
    placeholder: string
    speedMul: number
    width: number
    height: number
    ignoresHorn: boolean
    alwaysHonkBack: boolean
    tint?: number
  }
> = {
  rickshaw: {
    texture: 'rickshaw',
    placeholder: 'ph_rickshaw',
    speedMul: 0.55,
    width: 36,
    height: 40,
    ignoresHorn: false,
    alwaysHonkBack: false,
  },
  mehran: {
    texture: 'car_mehran',
    placeholder: 'ph_mehran',
    speedMul: 0.7,
    width: 32,
    height: 50,
    ignoresHorn: false,
    alwaysHonkBack: false,
  },
  truck: {
    texture: 'truck',
    placeholder: 'ph_truck',
    speedMul: 0.35,
    width: 48,
    height: 74,
    ignoresHorn: false,
    alwaysHonkBack: true,
  },
  wagon: {
    texture: 'wagon',
    placeholder: 'ph_wagon',
    speedMul: 0.65,
    width: 40,
    height: 64,
    ignoresHorn: false,
    alwaysHonkBack: false,
  },
  donkey: {
    texture: 'donkey_cart',
    placeholder: 'ph_donkey',
    speedMul: 0.15,
    width: 36,
    height: 46,
    ignoresHorn: true,
    alwaysHonkBack: false,
  },
  wrongway: {
    texture: 'bike_player',
    placeholder: 'ph_wrongway',
    speedMul: 1.4,
    width: 22,
    height: 40,
    ignoresHorn: false,
    alwaysHonkBack: false,
  },
  onewheel: {
    texture: 'bike_player',
    placeholder: 'ph_onewheel',
    speedMul: 0.9,
    width: 24,
    height: 46,
    ignoresHorn: false,
    alwaysHonkBack: false,
  },
  doodh: {
    texture: 'bike_player',
    placeholder: 'ph_doodh',
    speedMul: 0.6,
    width: 28,
    height: 44,
    ignoresHorn: false,
    alwaysHonkBack: false,
  },
  goat: {
    texture: 'donkey_cart',
    placeholder: 'ph_goat',
    speedMul: 0.25,
    width: 32,
    height: 20,
    ignoresHorn: true,
    alwaysHonkBack: false,
  },
}
