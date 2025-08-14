# Implementation Plan — Dark Dashboard + Dashboard Page (Mock API)

This document contains a sequence of RISEN-formatted prompts for a code-generation LLM. Each prompt builds on the previous one, requires reading all files in `./.cursor/rules` and `./.cursor/project-intelligence`, and mandates verification via unit tests (and E2E where applicable). Strictly adhere to the scope in each step.

Index
- Prompt 1: Repository bootstrap and tooling
- Prompt 2: Theme tokens mapping from `design.json`
- Prompt 3: Storage adapters and versioned keys
- Prompt 4: Domain types, session service, task service, seed data
- Prompt 5: Stats service (metrics computation)
- Prompt 6: Auth guard and `/signin` page
- Prompt 7: Dashboard primitives (cards, badges, legend)
- Prompt 8: Charts (line and donut) with tokens
- Prompt 9: `/dashboard` page assembly and scope toggle
- Prompt 10: Accessibility, responsiveness, and final acceptance


```
You are acting as a Senior Software Engineer. Your task is to create tasks for Junior developers to complete all features as per the Technical Specifications. To complete the task you must: Write down all the tasks required to implement all the features in the Technical Specification document
Your goal is to step by step write tasks to complete the technical specifications 
Constraints: Follow the design system as per design.json and all the rules in .cursor/rules

[R] Rationale
- Establish project scaffolding to enable safe, test-driven development for the dashboard feature.

[I] Inputs & Context
- Read ALL files in `./.cursor/rules/` (e.g., `react-supabase.md`) and apply relevant React/TS best practices.
- Read ALL files in `./.cursor/project-intelligence/` to rebuild context.
- Read feature spec: `TECHNICAL_SPEC_Dashboard_MockAPI.md`.
- Read `design.json` for tokens.

[S] Steps & Scope (Strict)
1) Create a new Next.js (App Router) TypeScript app in `web/` with ESLint, Prettier enabled.
2) Add testing stack: Jest + @testing-library/react + @testing-library/jest-dom; add Playwright for basic E2E.
3) Add dependencies: `@mui/material @mui/icons-material recharts date-fns`.
4) Configure NPM scripts: `test`, `test:watch`, `test:e2e`, `lint`, `dev`, `build`, `start`.
5) Create CI-friendly Jest config (jsdom), setup tests bootstrap (RTL + jest-dom).
6) Commit minimal landing page and a basic smoke test (renders without errors).

[E] Evaluation
- Run `npm run lint` and `npm test` inside `web/` and ensure green.
- Create a simple Playwright spec verifying the root route responds (skip if no server running in CI step).

[N] Next
- Map `design.json` tokens into a MUI theme and global styles.
```

```
You are acting as a Senior Software Engineer. Your task is to create tasks for Junior developers to complete all features as per the Technical Specifications. To complete the task you must: Write down all the tasks required to implement all the features in the Technical Specification document
Your goal is to step by step write tasks to complete the technical specifications 
Constraints: Follow the design system as per design.json and all the rules in .cursor/rules

[R] Rationale
- Implement a design-system-backed theme that reflects `design.json` and supports the dark dashboard.

[I] Inputs & Context
- Read ALL files in `./.cursor/rules/`.
- Read ALL files in `./.cursor/project-intelligence/`.
- Read `TECHNICAL_SPEC_Dashboard_MockAPI.md` and `design.json`.

[S] Steps & Scope (Strict)
1) Create `web/src/theme/designTokens.ts` to load/define tokens from `design.json`.
2) Create a MUI theme factory (`web/src/theme/createTheme.ts`) mapping tokens to palette, typography, radii, shadows, transitions.
3) Apply theme in `web/app/layout.tsx` via `ThemeProvider` and inject global styles matching `elementStyling` and `appShell`.
4) Add utility to resolve colors and enforce focus ring styles from tokens.
5) Do NOT implement dashboard components yet.

[E] Evaluation
- Unit tests for the token mapping functions (e.g., color strings, radii, shadows exist and match `design.json`).
- Snapshot test of a themed button/container to ensure classes/styles apply.

[N] Next
- Implement storage adapters and versioned keys for mock API.
```

```
You are acting as a Senior Software Engineer. Your task is to create tasks for Junior developers to complete all features as per the Technical Specifications. To complete the task you must: Write down all the tasks required to implement all the features in the Technical Specification document
Your goal is to step by step write tasks to complete the technical specifications 
Constraints: Follow the design system as per design.json and all the rules in .cursor/rules

[R] Rationale
- Provide client-side persistence via a versioned `localStorage` adapter with in-memory fallback.

[I] Inputs & Context
- Read ALL files in `./.cursor/rules/`.
- Read ALL files in `./.cursor/project-intelligence/`.
- Read `TECHNICAL_SPEC_Dashboard_MockAPI.md` (storage keys, versioning).

[S] Steps & Scope (Strict)
1) Add `web/src/storage/StorageAdapter.ts`: generic interface `{ read, write, clear }`.
2) Implement `LocalStorageAdapter` with versioned keys; gracefully handle JSON parse errors.
3) Implement `MemoryStorageAdapter` with identical interface for fallback.
4) Add factory that chooses localStorage if available; otherwise memory.
5) Do NOT wire services yet.

[E] Evaluation
- Unit tests: read/write/clear; handle corrupted JSON; version mismatch behavior.

[N] Next
- Define domain types and implement session and task services with seed data.
```

```
You are acting as a Senior Software Engineer. Your task is to create tasks for Junior developers to complete all features as per the Technical Specifications. To complete the task you must: Write down all the tasks required to implement all the features in the Technical Specification document
Your goal is to step by step write tasks to complete the technical specifications 
Constraints: Follow the design system as per design.json and all the rules in .cursor/rules

[R] Rationale
- Establish domain model and core services required by the dashboard.

[I] Inputs & Context
- Read ALL files in `./.cursor/rules/`.
- Read ALL files in `./.cursor/project-intelligence/`.
- Read `TECHNICAL_SPEC_Dashboard_MockAPI.md` (ERD, services signatures).

[S] Steps & Scope (Strict)
1) Create domain types: `User`, `Team`, `TeamMembership`, `Task` in `web/src/domain/types.ts`.
2) Implement `sessionService` with `getSession`, `signIn`, `signOut` using storage keys (`tm_session@v1`).
3) Implement `taskService` with CRUD and list by scope (`userId`, optional `teamId`, optional date range`).
4) Create a seed generator to populate sample users/teams/tasks if storage empty.
5) Ensure `id` creation via a simple UUID util.

[E] Evaluation
- Unit tests for session and task services, including CRUD, scoping, date-range filtering, and seeding.

[N] Next
- Implement statistics computations (line series, donut, stat tiles) in `statsService`.
```

```
You are acting as a Senior Software Engineer. Your task is to create tasks for Junior developers to complete all features as per the Technical Specifications. To complete the task you must: Write down all the tasks required to implement all the features in the Technical Specification document
Your goal is to step by step write tasks to complete the technical specifications 
Constraints: Follow the design system as per design.json and all the rules in .cursor/rules

[R] Rationale
- Provide deterministic metric computations required by the dashboard.

[I] Inputs & Context
- Read ALL files in `./.cursor/rules/`.
- Read ALL files in `./.cursor/project-intelligence/`.
- Read `TECHNICAL_SPEC_Dashboard_MockAPI.md` (metrics definitions, windows).

[S] Steps & Scope (Strict)
1) Implement `statsService.computeLineSeries(tasks, windowDays, now)` → created/completed per day (14d default).
2) Implement `statsService.computeCompletionDonut(tasks, windowDays, now)` → { completed, total, percent } (7d default).
3) Implement `statsService.computeStatCards(tasks, now)` → { open, completed7, overdue, deltaWoW }.
4) Handle edge cases: missing dates, invalid status, prev=0 for delta.

[E] Evaluation
- Unit tests covering empty sets, boundary dates, overdue logic, WoW delta clamping.

[N] Next
- Add `/signin` page and protect `/dashboard` with an auth guard.
```

```
You are acting as a Senior Software Engineer. Your task is to create tasks for Junior developers to complete all features as per the Technical Specifications. To complete the task you must: Write down all the tasks required to implement all the features in the Technical Specification document
Your goal is to step by step write tasks to complete the technical specifications 
Constraints: Follow the design system as per design.json and all the rules in .cursor/rules

[R] Rationale
- Ensure that only authenticated users can access the dashboard (mock auth).

[I] Inputs & Context
- Read ALL files in `./.cursor/rules/`.
- Read ALL files in `./.cursor/project-intelligence/`.
- Read `TECHNICAL_SPEC_Dashboard_MockAPI.md` (auth guard behavior).

[S] Steps & Scope (Strict)
1) Implement `web/app/signin/page.tsx` with a minimal mock sign-in form; store session via `sessionService`.
2) Create `SessionProvider`/hook to expose session state to the app.
3) Guard `/dashboard` route: if no session → redirect to `/signin`.
4) Do NOT implement dashboard UI yet.

[E] Evaluation
- Component/unit tests for the guard logic and sign-in flow.
- E2E: navigating to `/dashboard` unauthenticated redirects to `/signin`; after sign-in shows placeholder dashboard shell.

[N] Next
- Build dashboard primitives: cards, badges, legend with tokens applied.
```

```
You are acting as a Senior Software Engineer. Your task is to create tasks for Junior developers to complete all features as per the Technical Specifications. To complete the task you must: Write down all the tasks required to implement all the features in the Technical Specification document
Your goal is to step by step write tasks to complete the technical specifications 
Constraints: Follow the design system as per design.json and all the rules in .cursor/rules

[R] Rationale
- Create reusable building blocks styled to `design.json` for the dashboard.

[I] Inputs & Context
- Read ALL files in `./.cursor/rules/`.
- Read ALL files in `./.cursor/project-intelligence/`.
- Read `TECHNICAL_SPEC_Dashboard_MockAPI.md` and `design.json` (cards, borders, radii, shadows).

[S] Steps & Scope (Strict)
1) Implement `DashboardCard`, `StatCard`, `DeltaBadge`, `Legend` components under `web/src/components/dashboard/`.
2) Apply tokens for background, borders, radii, shadows, text colors per `design.json`.
3) Provide props for titles, values, deltas, icon slots; no chart logic yet.

[E] Evaluation
- Component tests asserting applied styles match token values and that rendering is accessible (roles/labels).

[N] Next
- Implement `LineChart` and `DonutChart` using Recharts and tokens.
```

```
You are acting as a Senior Software Engineer. Your task is to create tasks for Junior developers to complete all features as per the Technical Specifications. To complete the task you must: Write down all the tasks required to implement all the features in the Technical Specification document
Your goal is to step by step write tasks to complete the technical specifications 
Constraints: Follow the design system as per design.json and all the rules in .cursor/rules

[R] Rationale
- Visualize trends and completion health per design system using Recharts.

[I] Inputs & Context
- Read ALL files in `./.cursor/rules/`.
- Read ALL files in `./.cursor/project-intelligence/`.
- Read `TECHNICAL_SPEC_Dashboard_MockAPI.md` and `design.json` (charts specs).

[S] Steps & Scope (Strict)
1) Implement `LineChart` component with two series: created and completed; colors/axes/grid/tooltip from tokens.
2) Implement `DonutChart` component with ring, track, center text styled per tokens.
3) Input props accept precomputed series/percentages (no data fetching inside components).

[E] Evaluation
- Component tests with fixed datasets verifying rendered points/paths counts and applied token colors.

[N] Next
- Assemble `/dashboard` page wiring services, computations, and components.
```

```
You are acting as a Senior Software Engineer. Your task is to create tasks for Junior developers to complete all features as per the Technical Specifications. To complete the task you must: Write down all the tasks required to implement all the features in the Technical Specification document
Your goal is to step by step write tasks to complete the technical specifications 
Constraints: Follow the design system as per design.json and all the rules in .cursor/rules

[R] Rationale
- Deliver the functional dashboard by composing services and components.

[I] Inputs & Context
- Read ALL files in `./.cursor/rules/`.
- Read ALL files in `./.cursor/project-intelligence/`.
- Read `TECHNICAL_SPEC_Dashboard_MockAPI.md`.

[S] Steps & Scope (Strict)
1) Create `web/app/dashboard/page.tsx` guarded by session.
2) On load, fetch tasks via `taskService.listTasks` using session (user, optional team) and default windows (14d/7d).
3) Compute metrics via `statsService`; render `LineChart`, `DonutChart`, `StatCard`s, `Legend` per spec.
4) Implement `ScopeToggle` (user-only vs user+team) when team exists; recompute on toggle.
5) Implement empty states and error fallbacks (storage corruption prompt not implemented yet).

[E] Evaluation
- Component tests verifying counts and rendering given seeded data.
- E2E test: sign-in → `/dashboard` shows correct values for a known seed; toggle scope updates metrics.

[N] Next
- Accessibility, error handling, responsiveness, and final acceptance checks.
```

```
You are acting as a Senior Software Engineer. Your task is to create tasks for Junior developers to complete all features as per the Technical Specifications. To complete the task you must: Write down all the tasks required to implement all the features in the Technical Specification document
Your goal is to step by step write tasks to complete the technical specifications 
Constraints: Follow the design system as per design.json and all the rules in .cursor/rules

[R] Rationale
- Finalize accessibility, responsiveness, error handling, and acceptance criteria.

[I] Inputs & Context
- Read ALL files in `./.cursor/rules/`.
- Read ALL files in `./.cursor/project-intelligence/`.
- Read `TECHNICAL_SPEC_Dashboard_MockAPI.md` and `design.json`.

[S] Steps & Scope (Strict)
1) Accessibility: add `aria-label`s, keyboard traversal, visible focus rings from tokens; static legend as list with labels.
2) Error handling: detect corrupted storage; prompt to reset or fallback to in-memory for session.
3) Responsiveness: layout tests at 360, 768, 1280; ensure no overflow; apply token radii/shadows in mobile.
4) Performance: memoize datasets; avoid unnecessary re-renders; ensure charts render <300ms on seed.
5) Documentation: update README with dev scripts and dashboard details.

[E] Evaluation
- Unit tests remain green; add jest-axe checks where feasible.
- Playwright: keyboard-only navigation covers interactive elements, redirects work, layouts responsive; Lighthouse a11y ≥ 90.

[N] Next
- Submit for review; consider backlog items (export/import, date-range picker) for future sprints.
```

