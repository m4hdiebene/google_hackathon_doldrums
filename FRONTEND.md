# SecondStep frontend

The frontend is a **React 19 + Vite 8** single-page app. React components and a session reducer own the UI; the old static page and imperative DOM controller have been removed. The existing responsive CSS design and dependency-free API validation are preserved. Vite builds production assets into `d:\M-093\google_hackathon\dist`, served by Firebase Hosting or the local Express server.

Use Node 24 (matching the backend runtime); the frontend tooling requires at least Node 22.12. Use the root lockfile for reproducible dependency versions.

## Run locally

From `d:\M-093\google_hackathon`:

```powershell
npm run install:all
npm run dev
```

Open **http://127.0.0.1:5173**. `npm run dev` starts Vite with React Fast Refresh and the Express API on port 5000, and stops both on Ctrl+C. Vite proxies `/api` to the backend so the browser keeps using same-origin requests.

For separate terminals, use `npm run dev:api` and `npm run dev:frontend`. The backend supports `PORT`; Vite uses that port for its default proxy target. Alternatively, set the server-only `API_PROXY_TARGET` environment variable to an existing backend URL. Never prefix Gemini secrets with `VITE_`: variables with that prefix are public browser configuration.

## Build and deploy

```powershell
npm run build
npm start
```

This serves the built frontend and API together at http://localhost:5000. Rebuild after source changes, or use Vite development instead. `npm run preview` serves the built assets at http://127.0.0.1:4173 and proxies `/api` to a separately running API server; it is a local preview, not a production server.

`npm run deploy` uses the existing Firebase project configuration. Hosting now publishes `dist`, automatically runs `npm run build` in its predeploy hook, and preserves the `/api/**` function rewrite before the SPA fallback. Firebase deployment, billing, and production credentials still need verification.

## Source layout

- `d:\M-093\google_hackathon\index.html`: Vite document shell; React mounts at `#root`.
- `d:\M-093\google_hackathon\src\main.jsx`: React root and StrictMode.
- `d:\M-093\google_hackathon\src\App.jsx`: workspace composition.
- `d:\M-093\google_hackathon\src\components`: attempt form, image upload/camera (`ImageInput.jsx`, `CameraCapture.jsx`), editable transcript confirmation gate (`TranscriptConfirm.jsx`), feedback (`FeedbackPanel.jsx`), practice (`PracticeCard.jsx`), page layout, and icons.
- `d:\M-093\google_hackathon\src\hooks\useLearningSession.js`: requests (`POST /api/transcribe` and `POST /api/analyze`), cancellation, timeouts, object-URL cleanup, lifecycle cleanup, and focus refs.
- `d:\M-093\google_hackathon\src\lib\session.mjs`: pure reducer for input modes, OCR transcription, confirmation gate, progressive hints, review, and practice transitions.
- `d:\M-093\google_hackathon\src\lib\review.mjs`: shared request/input/response validation (including progressive `hints`, `category`, `stepFeedback`, and `disputeNote`).
- `d:\M-093\google_hackathon\src\lib\image.mjs`: client-side image validation, EXIF/canvas rotation, downscaling (`<= 1600px`), and JPEG re-encoding.
- `d:\M-093\google_hackathon\src\lib\transcription.mjs`: `/api/transcribe` client and response validation.
- `d:\M-093\google_hackathon\src\styles.css`: responsive design for typed, photo, camera, confirmation, feedback, and practice views.
- `d:\M-093\google_hackathon\public\favicon.svg`: untransformed public asset; no duplicate static app.
- `d:\M-093\google_hackathon\vite.config.mjs`: React plugin, local API proxies, and build configuration.

There is no router or external state library: this is one workspace.

## Current boundary

The typed-input workspace, image upload, live camera capture, client-side rotation/downscaling, Gemini OCR (`POST /api/transcribe`), mandatory editable transcript confirmation gate (blocking `[unclear]` tokens), step review (`POST /api/analyze`), progressive hints (1 → 2 → 3), misconception category pill, expandable worked correction, and 4-option practice check are implemented and connected end-to-end against `d:\M-093\google_hackathon\functions\index.js`. There are no canned results or hidden demo mode in the production UI.

Gemini credentials, prompt construction, structured-output generation, and authoritative validation reside in `functions/index.js`. Client validation is defense in depth, not a substitute. The legacy `/api/chat` route has been removed.

## Expected analysis contract

`POST /api/analyze`, with `Content-Type: application/json`:

```json
{
  "problem": "2(x + 3) = 14",
  "steps": ["2x + 3 = 14", "2x = 11", "x = 5.5"]
}
```

Limits: 500 problem characters, 6,000 raw work characters, 20 nonempty steps, 500 characters per step. Surrounding whitespace and empty lines are removed before submission. Line numbers refer to this submitted step array, starting at 1.

Successful JSON response:

```json
{
  "outcome": "mistake_found",
  "firstIncorrectStep": 1,
  "incorrectStepQuote": "2x + 3 = 14",
  "concept": "Distributing across parentheses",
  "explanation": "The multiplier applies to both terms inside the parentheses.",
  "hint": "You multiplied x by 2. What happens when you also multiply 3 by 2?",
  "workedCorrection": ["2x + 6 = 14", "2x = 8", "x = 4"],
  "practice": {
    "question": "Which is the correct expansion of 3(x + 2) = 18?",
    "options": [
      { "id": "a", "text": "3x + 2 = 18" },
      { "id": "b", "text": "3x + 6 = 18" },
      { "id": "c", "text": "x + 6 = 18" },
      { "id": "d", "text": "3x + 5 = 18" }
    ],
    "correctOptionId": "b",
    "explanation": "Multiply both terms by 3: 3 × x + 3 × 2 = 3x + 6."
  }
}
```

- Outcomes: `mistake_found`, `no_mistake_found`, `insufficient_work`, `unsupported_problem`.
- Every outcome needs an explanation. A mistake also needs a valid 1-based line reference, exact submitted quote, concept, hint, nonempty correction, and practice.
- For other outcomes, `firstIncorrectStep` and `incorrectStepQuote` must be `null` or omitted. Optional concept/hint may be empty or omitted.
- `no_mistake_found` includes practice; correction may be empty. Do not claim mastery.
- Incomplete/unsupported attempts must have no correction or practice (`workedCorrection: []`, `practice: null`). Explain how the learner can proceed instead of inventing a diagnosis.
- Practice needs exactly four distinct IDs and texts, a matching `correctOptionId`, and an explanation. Answers are checked locally, not secured as an exam.
- Non-2xx responses show status-specific safe errors. Raw backend error bodies are never rendered.

## Interaction and privacy

Controlled React inputs dispatch reducer actions. Edits, switching examples, and resets abort the current request and invalidate all feedback/practice. Request-generation and reducer checks also prevent late responses from repopulating stale results. Reviews time out after 45 seconds; a ref blocks synchronous duplicate submissions before React commits loading state. Effects clean up listeners, timers, and requests on unmount (including StrictMode) and page lifecycle changes. Work is held only in the current page, never in local/session storage or application logs. React renders learner/model content as escaped text, with no Markdown, raw HTML injection, or direct DOM rendering.

The UI includes labeled fields, live status announcements, native radio groups and correction disclosure, focus indicators, reduced-motion support, and stacked mobile layouts. The existing Inter font uses Google Fonts with system fallback. No other third-party frontend assets are required.

## Validate

```powershell
npm run check
npm test
npm run test:browser
npm run test:browser:dev
npm run test:integration
```

`npm run check` checks non-JSX syntax and builds the full JSX/CSS module graph. Unit tests use Node's built-in test runner for API validation and reducer transitions. Browser tests use an installed Chrome/Edge executable and Node's built-in WebSocket support. Set `BROWSER_PATH` if the browser is elsewhere. The default browser command builds and tests the production bundle; `test:browser:dev` runs the same interactions through Vite with React StrictMode and checks for React console errors. Both use isolated synthetic analysis responses, not live Gemini, and write screenshots to `d:\M-093\google_hackathon\test-results` (ignored by Git).

Integration tests start the actual Express server and verify built assets, Vite dev/preview API proxying, safe missing-route responses, environment-file blocking, and Firebase build/hosting configuration. They do not call Gemini; the backend may load its existing local environment while starting, but tests do not print credentials. These checks do not establish live model accuracy or a successful Firebase deployment.