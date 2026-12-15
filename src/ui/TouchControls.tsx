import { useCallback, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { EventBus } from '../EventBus'
import { hornSystem } from '../game/systems/HornSystem'
import { hapticLight } from '../game/systems/Haptics'

type PressState = { left: boolean; right: boolean; brake: boolean; horn: boolean }

export function TouchControls() {
  const state = useRef<PressState>({
    left: false,
    right: false,
    brake: false,
    horn: false,
  })

  const emit = useCallback(() => {
    EventBus.emit('controls', { ...state.current })
  }, [])

  const set = (key: keyof PressState, v: boolean) => {
    state.current[key] = v
    emit()
  }

  const onHorn = () => {
    hornSystem.unlock()
    void hapticLight()
    EventBus.emit('horn-press')
  }

  const bind = (key: keyof PressState, isHorn = false) => ({
    onPointerDown: (e: ReactPointerEvent) => {
      e.preventDefault()
      ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
      if (isHorn) {
        onHorn()
        set('horn', true)
      } else {
        set(key, true)
        if (key === 'brake') void hapticLight()
      }
    },
    onPointerUp: (e: ReactPointerEvent) => {
      e.preventDefault()
      set(key, false)
    },
    onPointerCancel: () => set(key, false),
  })

  return (
    <div className="touch-controls" aria-hidden>
      <div className="touch-col left">
        <button type="button" className="touch-btn" {...bind('left')}>
          ◀
        </button>
        <button type="button" className="touch-btn" {...bind('right')}>
          ▶
        </button>
      </div>
      <div className="touch-col right">
        <button type="button" className="touch-btn brake" {...bind('brake')}>
          BRAKE
        </button>
        <button type="button" className="touch-btn horn" {...bind('horn', true)}>
          HORN
        </button>
      </div>
    </div>
  )
}
