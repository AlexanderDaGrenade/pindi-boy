import { getCreditsFromManifest } from '../game/assets'
import { useGameStore } from '../store/gameStore'

const EXTRA = [
  {
    credit: 'Kenney Racing Pack',
    license: 'CC0',
    url: 'https://kenney.nl/assets/racing-pack',
  },
  {
    credit: 'Kenney Pixel Vehicle Pack',
    license: 'CC0',
    url: 'https://kenney.nl/assets/pixel-vehicle-pack',
  },
  {
    credit: 'OpenGameArt bikes',
    license: 'CC0',
    url: 'https://opengameart.org/content/bikes',
  },
  {
    credit: 'GrafxKid top-down arcade racing',
    license: 'CC0',
    url: 'https://opengameart.org/content/top-down-arcade-racing-game',
  },
  {
    credit: 'MinZinn Pixel Vehicles',
    license: 'Free',
    url: 'https://minzinn.itch.io/pixelvehicles',
  },
  {
    credit: 'MetroCity Free Top Down Cars',
    license: 'Free',
    url: 'https://jik-a-4.itch.io/metrocity-free-top-down-cars-pack',
  },
  {
    credit: 'Baloo 2 (Google Fonts)',
    license: 'OFL',
    url: 'https://fonts.google.com/specimen/Baloo+2',
  },
]

export function Credits() {
  const setScreen = useGameStore((s) => s.setScreen)
  const fromManifest = getCreditsFromManifest()

  return (
    <div className="screen credits">
      <header className="panel-header">
        <button type="button" className="btn ghost" onClick={() => setScreen('menu')}>
          ← Back
        </button>
        <h2>CREDITS</h2>
        <span />
      </header>
      <p className="credits-intro">
        Drop free packs into <code>public/assets/</code> — the manifest swaps them in
        automatically. Until then, procedural placeholders keep the game playable.
      </p>
      <ul className="credits-list">
        {EXTRA.map((c) => (
          <li key={c.credit}>
            <strong>{c.credit}</strong>
            <span>{c.license}</span>
            <a href={c.url} target="_blank" rel="noreferrer">
              link
            </a>
          </li>
        ))}
        {fromManifest.map((c) => (
          <li key={c.credit}>
            <strong>{c.credit}</strong>
            <span>{c.license}</span>
            <em>{c.keys.join(', ')}</em>
          </li>
        ))}
      </ul>
      <p className="credits-note">
        Poyon Oil is a parody catchphrase only — fan reference, not affiliated.
      </p>
    </div>
  )
}
