# Optiyou

Plan and log a workout around the equipment at Cloverdale Recreation Centre in Surrey, BC. The floor layout is illustrative. Optiyou does not collect or display machine occupancy. Use Swap to choose another station or Do later to continue with the next exercise. See the [research and site evidence](docs/cloverdale-pilot.md).

Open `public/index.html` for the static planner or serve the public directory for consistent browser storage. The app and website share these versioned files. Bump asset filenames together with HTML and iOS resource references whenever changing a published immutable asset. Workout data stays local. Clearing app or site storage removes it.

Run `node --test checks/gym.test.cjs` for the gym model and resource checks.

Use **Guide** for the [muscle and training reference](docs/training-guide.md) and **Plans** for editable sessions. Private setup notes, saved workouts and history stay on the device. The member planner has no camera permission, occupancy reporting or map authoring.

## Develop

```bash
npm ci
npx wrangler d1 migrations apply optiyou-core --local
npm run dev
```

## Legacy backend

The retained Worker was scaffolded as a Cloudflare-first product intelligence platform for U.S./Canada packaged food. The main Worker exposes `/v1/scan`, product lookup, scoring, contribution/upload, AI ask, methodology, StoreKit notification, and admin API surfaces. The storage split is D1 for structured truth, R2 for artifacts, KV for hot product cards and config, Queues for async ingestion, Analytics Engine for usage signals, Workers AI/AI Gateway for extraction and explanations, and Vectorize for the evidence graph.

Architecture details live in `docs/platform-architecture.md`. D1 migrations live in `migrations/`.

## iOS

The SwiftUI app in `ios/` opens the bundled workout planner in WKWebView. Native SwiftUI handles set entry. The app uses local storage, separate from the browser. Open the checked-in project directly, or regenerate with XcodeGen.

```bash
xcodegen generate --spec ios/project.yml
open ios/Optiyou.xcodeproj
```

The gym target excludes the former product UI and network client. Keep the scoring models for the existing unit tests. Verify set entry, per-side labels, resume after restart and external links on iOS 17 or later before distribution.

## Verify

```bash
npm run typecheck
npm test
npm run check
```

## Deploy

Production deploys run from GitHub Actions on pushes to `main`.

```bash
npm run deploy
```

Operational details live in `docs/cloudflare-operations.md`.
