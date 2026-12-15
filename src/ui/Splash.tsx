import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'

export function Splash() {
  const setScreen = useGameStore((s) => s.setScreen)

  useEffect(() => {
    const t = window.setTimeout(() => setScreen('menu'), 1800)
    return () => window.clearTimeout(t)
  }, [setScreen])

  return (
    <div className="screen splash" onClick={() => setScreen('menu')}>
      <div className="splash-glow" />
      <h1 className="brand">PINDI BOY RIDER</h1>
      <p className="splash-tag">Islamabad traffic never sleeps</p>
      <p className="splash-hint">Tap to continue</p>
    </div>
  )
}
