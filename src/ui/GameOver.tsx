import { Capacitor } from '@capacitor/core'
import { Share } from '@capacitor/share'
import { useGameStore } from '../store/gameStore'
import { hornSystem } from '../game/systems/HornSystem'

export function GameOver() {
  const setScreen = useGameStore((s) => s.setScreen)
  const line = useGameStore((s) => s.lastGameOverLine)
  const score = useGameStore((s) => s.lastScore)
  const best = useGameStore((s) => s.bestScore)

  const share = async () => {
    const text = `PINDI BOY RIDER — Score ${score}!\n"${line}"\nCan you beat my high score?`
    try {
      if (Capacitor.isNativePlatform()) {
        await Share.share({ title: 'PINDI BOY RIDER', text, dialogTitle: 'Share score' })
      } else if (navigator.share) {
        await navigator.share({ title: 'PINDI BOY RIDER', text })
      } else {
        await navigator.clipboard.writeText(text)
        alert('Score copied to clipboard!')
      }
    } catch {
      /* user cancelled */
    }
  }

  const again = () => {
    hornSystem.unlock()
    useGameStore.getState().resetRun()
    useGameStore.getState().bumpPlayId()
    setScreen('playing')
  }

  return (
    <div className="overlay gameover-overlay">
      <div className="panel">
        <h2>GAME OVER</h2>
        <p className="gameover-line">“{line}”</p>
        <p className="gameover-score">Score {score}</p>
        <p className="gameover-best">Best {best}</p>
        <button type="button" className="btn primary" onClick={again}>
          RIDE AGAIN
        </button>
        <button type="button" className="btn" onClick={share}>
          SHARE
        </button>
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            useGameStore.getState().bumpPlayId()
            setScreen('menu')
          }}
        >
          MENU
        </button>
      </div>
    </div>
  )
}
