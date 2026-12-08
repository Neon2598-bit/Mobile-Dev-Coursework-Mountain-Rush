# 🚵 Mountain Rush

A 2D side-scrolling mountain-bike game built with **React Native (Expo SDK 58) + Firebase**.
You ride along a mountain trail. **Tap anywhere to jump** over rocks, boulders and fallen logs.
Crash = ride over. Your score is the distance in metres. Every 500 m is a new **stage**: the bike gets faster
and the sky changes from dawn to day to sunset to dusk.

## Coursework checklist
| Requirement | Where |
|---|---|
| Authentication | Firebase Auth email + password: `services/authService.ts`, `context/AuthContext.tsx`, `app/(auth)/login.tsx` |
| CRUD on one central model (`Ride`) | `services/rideService.ts`: Create (ride ends), Read (Top 10, My Rides), Update (note), Delete |
| State management | React Context: `AuthContext`, `LoaderContext`, `RidesContext` + hooks in `hooks/` |
| Navigation | Expo Router: Stack (root, auth) + Tabs (Home, Top 10, My Rides) |
| Route protection | `components/RequireAuth.tsx` |
| Validation + friendly errors | `utils/validation.ts`, `utils/errors.ts`, the form in `app/(auth)/login.tsx` |
| Server-side security | `firestore.rules` |

## Project structure
```
app/            screens (file name = route)
  _layout.tsx     providers + root Stack
  index.tsx       decides: login or home
  game.tsx        THE GAME SCREEN (drawing + game loop)
  (auth)/         login (log in + sign up in one screen)
  (dashboard)/    tabs: home, leaderboard, rides
components/     FormInput, RideButton, RequireAuth, MountainScene, game/ (Bike, Obstacles, Scenery, GameOverSheet)
context/        AuthContext, LoaderContext, RidesContext
hooks/          useAuth, useLoader, useRides
services/       firebaseConfig, authService, rideService  (only these talk to Firebase)
utils/          gameEngine (THE GAME RULES), format, color, validation, errors, notifications
types/ constants/
firestore.rules paste into Firebase Console
```

## Setup
1. **Firebase Console**: create a project → add a **Web app** → copy the config into `services/firebaseConfig.ts`.
2. **Authentication** → Sign-in method → enable **Email/Password**.
3. **Firestore Database** → create it (production mode) → **Rules** tab → delete everything, paste `firestore.rules` → **Publish**.
   (The collection is called `rides`, so the rules must be this file.)
4. `npm install`, then `npx expo start`, scan the QR code with **Expo Go** (SDK 58).
5. **APK:** change `android.package` in `app.json`, then `eas build -p android --profile production`.

## How the game works (viva notes)
- **Rules and drawing are separate.** `utils/gameEngine.ts` has only numbers and rules. `app/game.tsx` draws them.
- **Loop:** `requestAnimationFrame` → `step(world, dt)` → `setFrame` (draw again). `dt` = seconds since the last frame, so movement = speed × dt and the game runs the same on every phone.
- **Jump physics:** each frame `vy -= gravity × dt` and `y += vy × dt`. A tap sets `vy` to a big upward number. Gravity does the rest.
- **Tap buffer:** a tap is remembered for 0.15 s, so tapping just before landing still jumps.
- **Obstacles:** a distance counter creates one every so often. The gap is always longer than one jump, so every obstacle can be cleared.
- **Collision:** two rectangles overlap (boxes are 10 to 30% smaller than the pictures).
- **Endless background:** 4 layers move at different speeds (parallax). Each layer is drawn twice, side by side, and `shift % width` makes it loop.
- **Drawing:** the bike and obstacles are made only from rounded `View`s. The bike uses two helpers, `Line` and `Dot`.
- **Sky:** `mix()` blends two colours, so the sky fades smoothly into the next stage.
- **Saving:** when the ride ends `createRide()` runs; if the network fails there is a "Try again" button.
- **Security:** Firestore rules let a rider create a ride only for himself and edit only the `note` of his own ride.

See `STUDY-GUIDE.md` for a slow, step-by-step explanation.