<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## TECONZ Codebase Organisation Rules

- **Routing (`app/`)**: Keep `app/*/page.tsx` focused on metadata and route composition. Place page sections under `components/home/`, `components/about/`, `components/services/`, `components/work/`, or `components/contact/`.
- **Layout & Shared**: Place site-wide chrome in `components/layout/` and cross-feature widgets in `components/shared/`. Keep `components/ui/` strictly for shadcn / `@base-ui/react` primitives.
- **Component Folders**: Put substantial components in `PascalCase` folders beside their CSS / CSS Modules (e.g. `components/home/Hero/Hero.tsx` + `Hero.css`).
- **Data & Types**: Place static project/service/nav data in `data/<domain>/` and shared TypeScript contracts in `types/`.
- **Assets (`public/`)**: Group static assets under `public/images/<section>/`, `public/portfolio/<folder-slug>/`, and `public/fonts/` rather than at the `public/` root. Always import with `@/` paths.

