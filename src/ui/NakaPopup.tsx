import { EventBus } from '../EventBus'
import { NAKA_CHOICES, localize } from '../game/data/memes'
import { useGameStore } from '../store/gameStore'

export function NakaPopup() {
  const lang = useGameStore((s) => s.settings.language)

  const choose = (choice: 'papers' | 'chai' | 'run') => {
    EventBus.emit('naka-decision', { choice })
  }

  return (
    <div className="overlay naka-overlay">
      <div className="panel naka-panel">
        <h2>POLICE NAKA</h2>
        <p>Mamay rok rahe hain…</p>
        <button type="button" className="btn" onClick={() => choose('papers')}>
          {localize(NAKA_CHOICES.papers, lang)}
        </button>
        <button type="button" className="btn" onClick={() => choose('chai')}>
          {localize(NAKA_CHOICES.chai, lang)} (−20 coins)
        </button>
        <button type="button" className="btn danger" onClick={() => choose('run')}>
          {localize(NAKA_CHOICES.run, lang)}
        </button>
      </div>
    </div>
  )
}
