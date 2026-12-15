import { useGameStore } from '../store/gameStore'
import { EventBus } from '../EventBus'

export function HUD() {
  const run = useGameStore((s) => s.run)

  return (
    <div className="hud">
      <div className="hud-top">
        <div className="hud-stat">
          <span className="hud-label">SCORE</span>
          <span className="hud-value">{run.score}</span>
        </div>
        <div className="hud-stat">
          <span className="hud-label">Rs.</span>
          <span className="hud-value coin">{run.coins}</span>
        </div>
        <button
          type="button"
          className="hud-pause"
          onClick={() => {
            EventBus.emit('pause-request')
            useGameStore.getState().setScreen('paused')
          }}
        >
          ❚❚
        </button>
      </div>

      <div className="hud-meters">
        <div className="speed-meter">
          <span className="speed-num">{run.speedKmh}</span>
          <span className="speed-unit">km/h</span>
        </div>
        <div className="fuel-wrap">
          <div className="fuel-label">PETROL</div>
          <div className="fuel-bar">
            <div
              className="fuel-fill"
              style={{ width: `${Math.max(0, Math.min(100, run.fuel))}%` }}
            />
          </div>
        </div>
        <div className="dents" aria-label={`Dents remaining: ${run.dents}`}>
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className={`dent ${i < run.dents ? 'ok' : 'cracked'}`}>
              ⛑
            </span>
          ))}
        </div>
      </div>

      {run.turboActive && <div className="turbo-badge">POYON OIL!</div>}
      {run.hasHelmet && <div className="helmet-badge">HELMET</div>}
      {run.chaseRemaining != null && (
        <div className="chase-timer">
          MAMAY — {run.chaseRemaining.toFixed(1)}s
        </div>
      )}
    </div>
  )
}
