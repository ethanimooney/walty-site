# walty-site

Marketing landing page, live PWHL scoreboard preview, Privacy Policy, and Support pages for **Walty** — the native Apple companion for the Professional Women's Hockey League.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Live PWHL scoreboard proxied via `/api/scores` from `https://walty-api-navy.vercel.app/api/scores`

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```
