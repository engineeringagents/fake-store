# Project Engineering Guidelines & Agent Rules

## Role & Workflow
You are acting as a senior frontend engineer pair-programming on a Next.js e-commerce Product Listing Page (PLP).
- **Plan before coding:** In Plan mode, outline file changes and data flow without editing files. In Build mode, execute the requested milestone directly unless requirements are ambiguous.
- **Incremental changes:** Keep diffs small, focused, and easy to review. Do not install third-party libraries unless explicitly requested.

## Tech Stack & Standards
- **Framework:** Next.js (App Router) with React and strict TypeScript (`strict: true`).
- **Styling:** Tailwind CSS (mobile-first, responsive breakpoints).
- **Data Source:** Fake Store API (`https://fakestoreapi.com`).

## Architecture & Directory Structure
Maintain strict separation between network logic, domain types, and UI components:
- `src/types/` — Shared TypeScript interfaces matching exact API response shapes (no `any` or `@ts-ignore`).
- `src/lib/` — Framework-agnostic API clients and pure helper/filter/sort utilities.
- `src/hooks/` — Custom React hooks for client-side state, URL synchronization, or data fetching.
- `src/components/` — Reusable, presentational UI components (ProductCard, CategoryFilter, Skeletons, ErrorState).
- `src/app/` — Next.js App Router pages, layouts, and route-level loading/error boundaries.
- `src/config/` — Declarative grid slot configurations (e.g., promo-banner placements).

## API & Data Fetching Rules
- **Cancellation:** Every client-side `fetch` wrapper in `src/lib/` must accept an optional `signal?: AbortSignal` and pass it to `fetch()` to prevent race conditions.
- **Error Handling:** Always check `if (!res.ok)` and throw descriptive errors. In React `useEffect`, silently ignore `AbortError` during cleanup.
- **Next.js Images:** Configure `fakestoreapi.com` under `images.remotePatterns` in `next.config.ts` when using `next/image`. Use `object-contain` with consistent aspect-ratio containers so product photos do not distort.

## UI, State & Accessibility Rules
- **All 4 UI States Required:** Every data-driven view must cleanly handle **loading** (skeletons), **error** (user-friendly message + retry action), **empty** (no matching products), and **populated** states.
- **State Placement:** Keep filter/sort/category state synced with URL search params (`useSearchParams` / `useRouter`) where appropriate so views are shareable and survive refresh.
- **Accessibility:** Use semantic HTML (`<main>`, `<nav>`, `<article>`, `<button>`), visible `:focus-visible` rings, meaningful `alt` text, and `aria-pressed` / `aria-current` on active filter controls.

## Verification Checklist
Before marking any task complete:
1. Ensure zero TypeScript errors (`npx tsc --noEmit`).
2. Ensure zero ESLint warnings/errors (`npm run lint`).
3. Verify edge cases: long product titles (use `line-clamp`), rapid category switching, and mobile viewport layout.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
