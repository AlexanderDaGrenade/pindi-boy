/**
 * Asset manifest: key → path under /public/assets/.
 * When a real file is missing, the game uses generated placeholder graphics.
 * Drop Kenney / OpenGameArt / etc. packs into the paths below to swap them in.
 */

export type AssetEntry = {
  key: string
  path: string
  type: 'image' | 'audio' | 'font'
  credit?: string
  license?: string
  /** Optional tint hint for variety */
  defaultTint?: number
}

export const ASSET_MANIFEST: AssetEntry[] = [
  // --- Sprites (placeholders until user drops packs) ---
  {
    key: 'bike_player',
    path: 'assets/sprites/bike_player.png',
    type: 'image',
    credit: 'OpenGameArt / Kenney Racing Pack',
    license: 'CC0',
  },
  {
    key: 'cockpit',
    path: 'assets/sprites/cockpit_handlebars.png',
    type: 'image',
    credit: 'Original FPS cockpit / handlebars (or Blender render)',
    license: 'Original',
  },
  {
    key: 'car_mehran',
    path: 'assets/sprites/car_mehran.png',
    type: 'image',
    credit: 'Kenney Pixel Vehicle Pack / MinZinn',
    license: 'CC0 / Free',
  },
  {
    key: 'rickshaw',
    path: 'assets/sprites/rickshaw.png',
    type: 'image',
    credit: 'Placeholder / user pack',
    license: 'CC0',
  },
  {
    key: 'truck',
    path: 'assets/sprites/truck.png',
    type: 'image',
    credit: 'Kenney Racing Pack',
    license: 'CC0',
  },
  {
    key: 'wagon',
    path: 'assets/sprites/wagon.png',
    type: 'image',
    credit: 'MetroCity Free Top Down Cars',
    license: 'Free',
  },
  {
    key: 'donkey_cart',
    path: 'assets/sprites/donkey_cart.png',
    type: 'image',
    credit: 'Placeholder',
    license: 'CC0',
  },
  {
    key: 'police_bike',
    path: 'assets/sprites/police_bike.png',
    type: 'image',
    credit: 'GrafxKid top-down arcade racing',
    license: 'CC0',
  },
  {
    key: 'fuel',
    path: 'assets/sprites/fuel.png',
    type: 'image',
    credit: 'GrafxKid',
    license: 'CC0',
  },
  {
    key: 'poyon_oil',
    path: 'assets/sprites/poyon_oil.png',
    type: 'image',
    credit: 'Original placeholder',
    license: 'Original',
  },
  {
    key: 'coin',
    path: 'assets/sprites/coin.png',
    type: 'image',
    credit: 'Original placeholder',
    license: 'Original',
  },
  {
    key: 'helmet',
    path: 'assets/sprites/helmet.png',
    type: 'image',
    credit: 'Original placeholder',
    license: 'Original',
  },
  // --- Audio (procedural Web Audio used when files missing) ---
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

/** Credits list derived from manifest (unique authors). */
export function getCreditsFromManifest(): { credit: string; license: string; keys: string[] }[] {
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
