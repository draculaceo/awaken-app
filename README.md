# AWAKEN mobile starter

A small Expo / React Native starter targeting Expo SDK 58 for iOS and Android. It currently contains Home, Mentor, and Community tabs; Home includes quest completion, XP display, plan preview, and creature details entry points.

## Run

Requires Node.js 20.19.4 or newer.

```sh
npm install
npx expo install --fix
npx expo-doctor
npm start
```

Use the current Expo Go app to scan the terminal QR code, or run `npm run ios` / `npm run android` with the relevant simulator or device configured.

## Current boundaries

Quest state and community posts are local demo data and reset when the app restarts. The mentor screen is illustrative UI only; it does not call an AI service. No alarm scheduling, app blocking, accounts, server, or moderation backend is implemented. Do not treat the sample feed as real user content.

## Checks

```sh
npm test
```
