import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { createGameConfig } from './game/config/gameConfig'
import { EventBus } from './EventBus'

type Props = {
  onReady?: (game: Phaser.Game) => void
}

/**
 * Official Phaser + React pattern: mount the game once into a container ref,
 * speak to scenes through EventBus, destroy on unmount.
 */
export default function PhaserGame({ onReady }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<Phaser.Game | null>(null)

  useEffect(() => {
    if (!hostRef.current || gameRef.current) return

    const game = new Phaser.Game(createGameConfig(hostRef.current))
    gameRef.current = game
    onReady?.(game)

    const onScene = (scene: Phaser.Scene) => {
      if (scene.scene.key === 'Game') {
        EventBus.emit('game-ready')
      }
    }
    EventBus.on('current-scene', onScene)

    return () => {
      EventBus.off('current-scene', onScene)
      game.destroy(true)
      gameRef.current = null
    }
  }, [onReady])

  return <div ref={hostRef} className="phaser-host" id="phaser-game" />
}
