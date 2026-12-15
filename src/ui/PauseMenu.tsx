import { EventBus } from '../EventBus'
import { useGameStore } from '../store/gameStore'

export function PauseMenu() {
  const setScreen = useGameStore((s) => s.setScreen)

  return (
    <div className="overlay pause-overlay">
      <div className="panel">
        <h2>PAUSED</h2>
        <button
          type="button"
          className="btn primary"
          onClick={() => {
            setScreen('playing')
            EventBus.emit('resume-request')
          }}
        >
          RESUME
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => {
            EventBus.emit('resume-request')
            useGameStore.getState().bumpPlayId()
            setScreen('menu')
          }}
        >
          QUIT TO MENU
        </button>
      </div>
    </div>
  )
}
