# Hello Grace Yoga

A React-based website for Hello Grace Yoga.

**Live site:** [https://www.hellograceyoga.com](https://www.hellograceyoga.com)

## Development

### Install dependencies
```bash
npm install
```

### Run locally
```bash
npm start
```
Opens [http://localhost:3000](http://localhost:3000) in your browser. The page reloads on changes.

### Run tests
```bash
npm test
```

## Posting a class

Classes live in `public/class.json`. Write `start_date` and `end_date` in **Pittsburgh local time**, with no `Z` or offset at the end:

```json
"start_date": "2026-11-14T08:00:00",
"end_date":   "2026-11-15T20:00:00",
```

- `start_date` is when the first session begins and `end_date` is when the last one ends.
- These dates decide which classes show as upcoming and which date appears in the heading. The times visitors read come from the `sessions` text, so keep the two in agreement.
- Don't convert to UTC. A trailing `Z` would make the time UTC again.

## Deployment

This site is hosted on **GitHub Pages**. The `main` branch contains source code; the `gh-pages` branch contains the built site.

### Deploy to GitHub Pages
```bash
npm run deploy
```

This command:
1. Builds the production app (`npm run build`)
2. Pushes the `/build` folder to the `gh-pages` branch
3. GitHub Pages automatically serves the updated site

Changes typically appear within 1–3 minutes after deploy completes.

## Tech Stack
- React 18
- React Router
- GitHub Pages
