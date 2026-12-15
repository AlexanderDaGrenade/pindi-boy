import { useGameStore } from '../store/gameStore'

export function Settings() {
  const setScreen = useGameStore((s) => s.setScreen)
  const settings = useGameStore((s) => s.settings)
  const setSettings = useGameStore((s) => s.setSettings)

  return (
    <div className="screen settings">
      <header className="panel-header">
        <button type="button" className="btn ghost" onClick={() => setScreen('menu')}>
          ← Back
        </button>
        <h2>SETTINGS</h2>
        <span />
      </header>

      <label className="setting-row">
        <span>Sound</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={settings.soundVolume}
          onChange={(e) => setSettings({ soundVolume: Number(e.target.value) })}
        />
      </label>

      <label className="setting-row">
        <span>Music</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={settings.musicVolume}
          onChange={(e) => setSettings({ musicVolume: Number(e.target.value) })}
        />
      </label>

      <label className="setting-row">
        <span>Haptics</span>
        <input
          type="checkbox"
          checked={settings.haptics}
          onChange={(e) => setSettings({ haptics: e.target.checked })}
        />
      </label>

      <label className="setting-row">
        <span>Controls</span>
        <select
          value={settings.controlLayout}
          onChange={(e) =>
            setSettings({ controlLayout: e.target.value as 'buttons' | 'tilt' })
          }
        >
          <option value="buttons">On-screen buttons</option>
          <option value="tilt">Tilt to steer</option>
        </select>
      </label>

      <label className="setting-row">
        <span>Language</span>
        <select
          value={settings.language}
          onChange={(e) => setSettings({ language: e.target.value as 'en' | 'ur' })}
        >
          <option value="ur">Roman Urdu</option>
          <option value="en">English</option>
        </select>
      </label>
    </div>
  )
}
