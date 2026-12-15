import { Capacitor } from '@capacitor/core'
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics'
import { useGameStore } from '../../store/gameStore'

export async function hapticLight() {
  if (!useGameStore.getState().settings.haptics) return
  try {
    if (Capacitor.isNativePlatform()) {
      await Haptics.impact({ style: ImpactStyle.Light })
    } else if (navigator.vibrate) {
      navigator.vibrate(12)
    }
  } catch {
    /* ignore */
  }
}

export async function hapticMedium() {
  if (!useGameStore.getState().settings.haptics) return
  try {
    if (Capacitor.isNativePlatform()) {
      await Haptics.impact({ style: ImpactStyle.Medium })
    } else if (navigator.vibrate) {
      navigator.vibrate(25)
    }
  } catch {
    /* ignore */
  }
}

export async function hapticHeavy() {
  if (!useGameStore.getState().settings.haptics) return
  try {
    if (Capacitor.isNativePlatform()) {
      await Haptics.impact({ style: ImpactStyle.Heavy })
    } else if (navigator.vibrate) {
      navigator.vibrate([40, 30, 40])
    }
  } catch {
    /* ignore */
  }
}

export async function hapticNotify() {
  if (!useGameStore.getState().settings.haptics) return
  try {
    if (Capacitor.isNativePlatform()) {
      await Haptics.notification({ type: NotificationType.Warning })
    } else if (navigator.vibrate) {
      navigator.vibrate([30, 50, 30])
    }
  } catch {
    /* ignore */
  }
}
