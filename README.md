
# Jokes & Quotes Viewer

Lightweight React app (Vite) to browse jokes and quotes with simple cards and routes.

**Live Demo:** Not included — run locally following instructions below.

**Tech:** React, Vite, CSS modules (simple components)

**Highlights:**
- **Two tabs:** Jokes and Quotes routes
- **Reusable cards:** `JokeCard` and `QuoteCard` components
- **Small API layer:** `src/api/jokes.api.js` and `src/api/quotes.api.js`

**Quick Start**

1. Install dependencies

```bash
npm install
```

2. Run the development server

```bash
npm run dev
```

3. Open the app at the address printed by Vite (usually http://localhost:5173)

**Build**

```bash
npm run build
```

**Project Structure (key files)**

- `index.html` — Vite entry
- `vite.config.js` — Vite config
- `src/main.jsx` — App bootstrap and router
- `src/routes/__root.jsx` — Root layout
- `src/routes/jokes.jsx` — Jokes route view
- `src/routes/quotes.jsx` — Quotes route view
- `src/components/JokeCard.jsx` — Joke card component
- `src/components/QuoteCard.jsx` — Quote card component
- `src/api/jokes.api.js` — Jokes fetching helpers
- `src/api/quotes.api.js` — Quotes fetching helpers

**How it works**

- Routes load lists of items via the small API helpers in `src/api/`.
- Each item is rendered by its card component which contains markup and styles in the `components` folder.

**Development notes**

- Keep API helpers minimal and replace with real endpoints as needed.
- Components use local CSS files (see `JokeCard.css`, `QuoteCard.css`).

**Troubleshooting**

- If the dev server fails to start, delete `node_modules` and run `npm install` again.
- Check console for CORS or network issues when the APIs are remote.
---


