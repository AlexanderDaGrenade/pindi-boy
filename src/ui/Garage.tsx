import { BIKES, BIKE_ORDER } from '../game/data/bikes'
import { useGameStore } from '../store/gameStore'

export function Garage() {
  const setScreen = useGameStore((s) => s.setScreen)
  const unlocked = useGameStore((s) => s.unlockedBikes)
  const selected = useGameStore((s) => s.selectedBike)
  const coins = useGameStore((s) => s.totalCoins)
  const unlockBike = useGameStore((s) => s.unlockBike)
  const selectBike = useGameStore((s) => s.selectBike)

  return (
    <div className="screen garage">
      <header className="panel-header">
        <button type="button" className="btn ghost" onClick={() => setScreen('menu')}>
          ← Back
        </button>
        <h2>GARAGE</h2>
        <span className="coin-pill">Rs. {coins}</span>
      </header>
      <div className="bike-list">
        {BIKE_ORDER.map((id) => {
          const b = BIKES[id]
          const owned = unlocked.includes(id)
          const isSelected = selected === id
          return (
            <article key={id} className={`bike-card ${isSelected ? 'selected' : ''}`}>
              <div
                className="bike-swatch"
                style={{ background: `#${b.color.toString(16).padStart(6, '0')}` }}
              />
              <div className="bike-info">
                <h3>{b.name}</h3>
                <p>{b.tagline}</p>
                <div className="bike-stats">
                  <span>SPD {(b.speedMul * 100) | 0}%</span>
                  <span>BRK {(b.brakeMul * 100) | 0}%</span>
                </div>
              </div>
              {owned ? (
                <button
                  type="button"
                  className={`btn ${isSelected ? 'primary' : ''}`}
                  onClick={() => selectBike(id)}
                >
                  {isSelected ? 'SELECTED' : 'SELECT'}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn primary"
                  disabled={coins < b.price}
                  onClick={() => unlockBike(id, b.price)}
                >
                  BUY Rs.{b.price}
                </button>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
