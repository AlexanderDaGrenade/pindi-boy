/**
 * Asset manifest: key → path under /public/assets/.
 * Drop PNG/MP3 files with these exact names; Preload loads them and
 * overrides placeholders when present.
 */

export type AssetEntry = {
  key: string
  path: string
  type: 'image' | 'audio' | 'font'
  credit?: string
  license?: string
  defaultTint?: number
}

export const ASSET_MANIFEST: AssetEntry[] = [
  // --- Cockpit (FPS) ---
  {
    key: 'cockpit',
    path: 'assets/sprites/cockpit_handlebars.png',
    type: 'image',
    credit: 'Original FPS cockpit',
    license: 'Original',
  },
  {
    key: 'brake_glow',
    path: 'assets/sprites/brake_glow.png',
    type: 'image',
    credit: 'Original',
    license: 'Original',
  },

  // --- Player / traffic (rear view for FPS) ---
  {
    key: 'bike_player',
    path: 'assets/sprites/bike_player.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'car_mehran',
    path: 'assets/sprites/car_mehran.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'rickshaw',
    path: 'assets/sprites/rickshaw.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'truck',
    path: 'assets/sprites/truck.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'wagon',
    path: 'assets/sprites/wagon.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'donkey_cart',
    path: 'assets/sprites/donkey_cart.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'wrongway_bike',
    path: 'assets/sprites/wrongway_bike.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'onewheel_bike',
    path: 'assets/sprites/onewheel_bike.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'doodh_wala',
    path: 'assets/sprites/doodh_wala.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'goat',
    path: 'assets/sprites/goat.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'police_bike',
    path: 'assets/sprites/police_bike.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'thulla',
    path: 'assets/sprites/thulla.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },

  // --- Naka ---
  {
    key: 'naka_barrier',
    path: 'assets/sprites/naka_barrier.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'naka_cone',
    path: 'assets/sprites/naka_cone.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'naka_banner',
    path: 'assets/sprites/naka_banner.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },

  // --- Hazards ---
  {
    key: 'speedbreaker',
    path: 'assets/sprites/speedbreaker.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'pothole',
    path: 'assets/sprites/pothole.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'gutter',
    path: 'assets/sprites/gutter.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'puddle',
    path: 'assets/sprites/puddle.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },

  // --- Pickups ---
  {
    key: 'fuel',
    path: 'assets/sprites/fuel.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'poyon_oil',
    path: 'assets/sprites/poyon_oil.png',
    type: 'image',
    credit: 'Original',
    license: 'Original',
  },
  {
    key: 'coin',
    path: 'assets/sprites/coin.png',
    type: 'image',
    credit: 'Original',
    license: 'Original',
  },
  {
    key: 'helmet',
    path: 'assets/sprites/helmet.png',
    type: 'image',
    credit: 'Original',
    license: 'Original',
  },

  // --- Roadside ---
  {
    key: 'dhaba',
    path: 'assets/sprites/dhaba.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'thela',
    path: 'assets/sprites/thela.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'billboard',
    path: 'assets/sprites/billboard.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },
  {
    key: 'pole',
    path: 'assets/sprites/pole.png',
    type: 'image',
    credit: 'Custom / pack',
    license: 'CC0',
  },

  // --- FX ---
  {
    key: 'splash',
    path: 'assets/sprites/splash.png',
    type: 'image',
    credit: 'Original',
    license: 'Original',
  },
  {
    key: 'chalan_stamp',
    path: 'assets/sprites/chalan_stamp.png',
    type: 'image',
    credit: 'Original',
    license: 'Original',
  },

  // --- Audio (optional; procedural horns used until present) ---
  {
    key: 'horn_bike',
    path: 'assets/audio/horn_bike.mp3',
    type: 'audio',
    credit: 'Procedural / optional file',
    license: 'Original',
  },
  {
    key: 'horn_rickshaw',
    path: 'assets/audio/horn_rickshaw.mp3',
    type: 'audio',
    credit: 'Procedural / optional file',
    license: 'Original',
  },
  {
    key: 'horn_truck',
    path: 'assets/audio/horn_truck.mp3',
    type: 'audio',
    credit: 'Procedural / optional file',
    license: 'Original',
  },
  {
    key: 'horn_melody',
    path: 'assets/audio/horn_melody.mp3',
    type: 'audio',
    credit: 'Procedural unlockable',
    license: 'Original',
  },
  {
    key: 'horn_squeaky',
    path: 'assets/audio/horn_squeaky.mp3',
    type: 'audio',
    credit: 'Procedural unlockable',
    license: 'Original',
  },
]

export function getCreditsFromManifest(): {
  credit: string
  license: string
  keys: string[]
}[] {
  const map = new Map<string, { credit: string; license: string; keys: string[] }>()
  for (const a of ASSET_MANIFEST) {
    if (!a.credit) continue
    const existing = map.get(a.credit)
    if (existing) {
      existing.keys.push(a.key)
    } else {
      map.set(a.credit, {
        credit: a.credit,
        license: a.license ?? 'Unknown',
        keys: [a.key],
      })
    }
  }
  return [...map.values()]
}
