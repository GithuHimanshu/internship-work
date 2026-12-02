# Gym Web

Next.js (App Router) · TypeScript · Tailwind v4 · Axios · TanStack Query · zod

    npm install && cp .env.example .env.local && npm run dev

## Structure
- `src/app` – routes only (thin): `(auth)/login`, `admin`, `trainer`, `member`
- `src/features/<name>` – api, hooks, schemas (zod), types, components for one domain
- `src/components/ui` – design-system primitives · `components/layout` – shell, headers
- `src/lib` – axios client, query client, utils · `src/config` – env, routes, navigation
- `middleware.ts` – keeps each role inside its own dashboard

Add a feature: copy `features/users` (schemas → api → hooks → components), then add a page in `app/`.
