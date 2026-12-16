# PINDI BOY RIDER

Pakistani-traffic motorcycle dodging game — **first-person sitting view** over the handlebars, with horn chaos, police nakas, and truck-art vibes.

**Stack:** React 18 + Vite + TypeScript shell · Phaser 3 game · Zustand state · Capacitor (Android/iOS) · vite-plugin-pwa

## Play (web)

```bash
npm install
npm run dev
```

Open the local URL Vite prints (default `http://127.0.0.1:4537`).

- **Desktop:** Arrow keys / A·D steer · Space brake · H horn  
- **Mobile:** on-screen LEFT / RIGHT / BRAKE / HORN buttons  

```bash
npm run build
npm run preview
```

## Controls & loop

- Bike auto-accelerates; score = distance + near-misses + coins  
- 3 dents (lives); crash → flash + 2s invulnerability  
- Horn plays procedural Web Audio; NPCs move aside / ignore / honk back  
- Police naka every ~45–60s — stop for choices or get chased by Mamay  
- Power-ups: POYON OIL turbo, petrol refill, helmet (free naka pass)  

## Garage bikes (coins)

| Bike | Notes |
|------|--------|
| Honda CD-70 | Default, balanced |
| Honda CG-125 | Faster, worse brakes |
| Chinese 70cc | Cheap, random stall |
| Delivery rider | Wider hitbox, coin magnet |

## Assets

The game ships with **generated placeholder graphics** so it is fully playable with zero image packs.

Drop free packs into `public/assets/sprites/` (and audio into `public/assets/audio/`), then add their keys to `OPTIONAL_IMAGE_KEYS` in `src/game/scenes/PreloadScene.ts` (paths live in `src/game/assets.ts`):

- [Kenney Racing Pack](https://kenney.nl/assets/racing-pack) (CC0)
- [Kenney Pixel Vehicle Pack](https://kenney.nl/assets/pixel-vehicle-pack) (CC0)
- [OpenGameArt bikes](https://opengameart.org/content/bikes) (CC0)
- [GrafxKid top-down arcade racing](https://opengameart.org/content/top-down-arcade-racing-game) (CC0 — credit GrafxKid)
- [MinZinn Pixel Vehicles](https://minzinn.itch.io/pixelvehicles)
- [MetroCity Free Top Down Cars](https://jik-a-4.itch.io/metrocity-free-top-down-cars-pack)

Meme lines live in `src/game/data/memes.ts`. Difficulty in `src/game/config/difficulty.ts`.

## Android APK

```bash
npm install
npm run build
npx cap add android
npx cap sync
npx cap open android
```

In Android Studio: Build → Build Bundle(s) / APK(s) → Build APK(s).  
Portrait is locked via `@capacitor/screen-orientation`. Haptics use `@capacitor/haptics`.

## iOS

```bash
npm run build
npx cap add ios
npx cap sync
npx cap open ios
```

Requires macOS + Xcode. Archive from Xcode for TestFlight / App Store.

## Project layout

```
src/game/scenes      Boot, Preload, Game
src/game/entities    NPC / hazard type defs
src/game/systems     Horn (Web Audio), haptics, pools, placeholders
src/game/config      difficulty + Phaser config
src/game/data        memes, bikes
src/ui               React menus / HUD / touch controls
src/store            Zustand + localStorage
public/assets/       sprites, audio, fonts
```

## PWA

`vite-plugin-pwa` registers a service worker — install from browser “Add to Home Screen” for offline play after first visit.
