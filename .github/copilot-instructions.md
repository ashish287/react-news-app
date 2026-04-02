# Copilot / Agent instructions for NewsApp

## Quick summary
- Small React app bootstrapped with Create React App (CRA). Use `npm start` / `npm test` / `npm run build`.
- Key purpose: fetch and display top headlines per category (uses [NewsAPI.org]).
- Main UI pieces live in `src/components/`: `Navbar.js`, `News.js`, `NewsItem.js`, `Spinner.js`.

## Big picture / architecture
- App root: `src/App.js` — defines routes and provides a `setProgress` callback used with `react-top-loading-bar`.
- Data fetching and state live in `src/components/News.js`:
  - Keeps `articles`, `loading`, `page`, and `totalResults` in component state via React hooks.
  - Fetches data from `https://newsapi.org/v2/top-headlines` (API key currently inlined inside `News.js`).
  - Supports infinite scroll via `react-infinite-scroll-component` (`fetchMoreData` appends new results).
- Presentation: `src/components/NewsItem.js` renders a single article; `Spinner.js` is the loading indicator.

## Files to check first for any change
- `src/components/News.js` — core fetch & pagination logic, where to change API key or modify data flow.
- `src/App.js` — routing, `pageSize`, and how `setProgress` (loading bar) is injected.
- `src/sampleOutput.json` — sample response useful for offline testing / mocks.
- `package.json` — contains scripts and core deps (`react`, `react-router-dom`, `react-infinite-scroll-component`, `react-top-loading-bar`).

## Project-specific patterns & gotchas
- Functional components with React hooks only (no class components). Look for `useState`/`useEffect` patterns.
- Loading bar flow: `App` passes `setProgress` to `News`; numerical progress updates are done in `updateNews()` (see `News.js`).
- Pagination race: `News` often calls `setPage(page + 1)` then immediately calls fetch/update helpers that read `page` from state. Because state is async, prefer calling fetch helpers with explicit page arguments or await the state update (or compute nextPage locally) to avoid off-by-one requests.
- API key is currently hard-coded in `News.js` (search for `apiKey=`). Any agent touching auth/keys should note this and avoid committing new secrets.
- Infinite scroll uses `articles.length !== totalResults` to determine `hasMore` — tests should mock `totalResults` accordingly.

## Build, run and test commands (Windows/Dev)
- Start dev server: `npm start` (CRA default; opens on http://localhost:3000)
- Run tests: `npm test` (Jest + React Testing Library)
- Build production bundle: `npm run build`

## External integrations & dependencies to be aware of
- NewsAPI.org: rate limits and API key usage. Tests or CI should avoid hitting the live API; use `src/sampleOutput.json` for integration or unit test fixtures.
- react-infinite-scroll-component: controls load-more behaviour; unit tests can stub its `next` callback.
- react-top-loading-bar: `setProgress` values are numeric; ensure components update it predictably.

## Suggested safe modification patterns (concrete examples)
- Replace inlined API key by reading `process.env.REACT_APP_NEWS_API_KEY` (CRA env):
  - Example: `const apiKey = process.env.REACT_APP_NEWS_API_KEY || '<fallback>'` in `News.js` and update URLs to use `apiKey`.
- Make page-driven fetch deterministic by computing nextPage explicitly:
  - Example: `const nextPage = page + 1; setPage(nextPage); fetchPage(nextPage);` instead of setting state then calling fetch which reads `page`.
- For offline testing, import `src/sampleOutput.json` and return it from a mocked `fetch`.

## Tests & debugging tips
- Use console.log (existing code already logs parsed responses) and `src/sampleOutput.json` to drive deterministic tests.
- Unit tests: mock `fetch` or use a small integration utility that returns `sampleOutput.json` to avoid live API usage.

## Safety / security notes
- API key is committed in the code (`News.js`). Avoid exposing or changing keys in public commits — prefer env vars and document `.env` usage in PRs.

## Useful grep patterns for agents
- `News.js` (fetching, pagination) — `apiKey=`, `fetch(`, `page`, `pageSize`
- `App.js` (routing & `setProgress`) — `setProgress`, `pageSize`
- `sampleOutput.json` — offline response for tests

---
If anything here is unclear or you want me to add runnable examples (unit test stubs, a small mock wrapper for NewsAPI, or a codemod to replace the inlined API key with an env var), tell me which item to expand and I will iterate. 🎯