# Reactor Memory

A memory game for mobile, inspired by the "Start Reactor" task in Among Us. Watch the 4x4 grid flash a sequence, then repeat it. Each round adds one more cell.

Built with Expo, React Native and TypeScript.

## Features

- **4 screens:** Home, Game, Results, High Scores (React Navigation)
- **Navigation params:** difficulty is passed Home -> Game, and score and difficulty are passed Game -> Results
- **Device capture:** take an avatar photo with the camera (`expo-image-picker`)
- **Local storage:** avatar and high scores are saved with AsyncStorage
- **Free API:** the Results screen fetches a roast from a free insult API, with a local fallback if the network fails
- **Enum:** `Difficulty` (Easy, Normal, Hard, Impossible) controls flash speed
- **Multi-tap:** double-tap the replay button to spend one of two hints
- **Haptics:** vibration feedback on correct taps, mistakes and hints (`expo-haptics`)
- **App icon:** custom icon in `assets/icon.png`

## How to play

1. Take an avatar photo on the Home screen (optional).
2. Pick a difficulty and tap START.
3. Watch the flashing cells, then tap them in the same order.
4. Double-tap the replay button to see the sequence again (2 hints per game).
5. A wrong tap ends the game. Your score is saved and you get roasted.

## Run it

```bash
git clone [https://github.com/ericvald-ops/reactor-memory.git](https://github.com/ericvald-ops/reactor-memory.git)
cd reactor-memory
npm install
npx expo start
```

Scan the QR code with Expo Go on your phone. If it won't connect, use `npx expo start --tunnel`.

## Screenshots

(add screenshots here)

## Tech

Expo, React Native, TypeScript, React Navigation, AsyncStorage, expo-image-picker, expo-haptics.
