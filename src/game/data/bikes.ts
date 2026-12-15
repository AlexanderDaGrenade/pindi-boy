export type BikeId =
  | 'cd70'
  | 'cg125'
  | 'chinese70'
  | 'delivery'

export type BikeDef = {
  id: BikeId
  name: string
  tagline: string
  price: number
  color: number
  /** Speed multiplier */
  speedMul: number
  /** Brake strength (higher = stops faster) */
  brakeMul: number
  /** Hitbox width scale */
  hitboxScale: number
  /** Coin magnet radius (0 = none) */
  magnetRadius: number
  /** Chance per second of 1s engine stall */
  stallChancePerSec: number
}

export const BIKES: Record<BikeId, BikeDef> = {
  cd70: {
    id: 'cd70',
    name: 'Honda CD-70',
    tagline: 'Balanced classic — red legend',
    price: 0,
    color: 0xe63946,
    speedMul: 1,
    brakeMul: 1,
    hitboxScale: 1,
    magnetRadius: 0,
    stallChancePerSec: 0,
  },
  cg125: {
    id: 'cg125',
    name: 'Honda CG-125',
    tagline: 'Faster, worse brakes — Teesri main dhum',
    price: 500,
    color: 0x2a9d8f,
    speedMul: 1.18,
    brakeMul: 0.7,
    hitboxScale: 1,
    magnetRadius: 0,
    stallChancePerSec: 0,
  },
  chinese70: {
    id: 'chinese70',
    name: 'Chinese 70cc Copy',
    tagline: 'Cheap thrills — random engine stall',
    price: 200,
    color: 0xf4a261,
    speedMul: 0.95,
    brakeMul: 0.9,
    hitboxScale: 0.95,
    magnetRadius: 0,
    stallChancePerSec: 0.04,
  },
  delivery: {
    id: 'delivery',
    name: 'Delivery Rider',
    tagline: 'Food box = wider hitbox, coin magnet',
    price: 800,
    color: 0x457b9d,
    speedMul: 0.92,
    brakeMul: 1.05,
    hitboxScale: 1.25,
    magnetRadius: 90,
    stallChancePerSec: 0,
  },
}

export const BIKE_ORDER: BikeId[] = ['cd70', 'cg125', 'chinese70', 'delivery']
