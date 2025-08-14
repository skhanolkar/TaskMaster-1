# System Patterns

## Architecture overview
- Client-first web app using Next.js with Material UI
- Data via a client-side mock API (e.g., in-memory with optional `localStorage`/`IndexedDB` for persistence)
- Deployed on Vercel
- Emphasis on clear domain models: User, Task, Team

## Key technical decisions
- Client-side storage for initial releases; no server/backend
- Use Material UI as the design system for consistent UX
- Prefer TypeScript for type safety and maintainability
- Favor Next.js App Router if greenfield; otherwise Pages Router is acceptable
- Testing with Jest/React Testing Library for units; Playwright/Cypress for E2E

## Design patterns in use
- Feature modules: auth, tasks, teams, dashboard
- Service/Repository pattern over the mock API layer
- Adapter abstraction for storage (in-memory, `localStorage`, `IndexedDB`)
- Presentational vs. container components for complex UIs
- Optimistic UI updates for common task operations where safe
- Centralized error handling at the boundary of the mock API layer

## Data flow
- UI triggers service methods (e.g., `taskService.create`, `taskService.update`)
- Services call storage adapters; adapters encapsulate persistence details
- Domain types validated at boundaries; errors surfaced via typed results

## Routing & navigation
- Auth routes: sign up, sign in, sign out (or sign-out action)
- App routes: `/tasks`, `/teams`, `/dashboard`
- Guarded routes for authenticated sections

## Security considerations (client-side only)
- Do not store sensitive information beyond minimal auth state
- Clearly mark that auth is client-side mock; no real security guarantees
- Consider pluggable auth in the future (server/API or Supabase/Auth provider)

## Component relationships (high level)
- `AuthProvider`/`SessionProvider` exposes user/session state
- `TaskList`, `TaskItem`, `TaskEditor` compose the to-do experience
- `TeamManager` handles join/leave team
- `Dashboard` aggregates per-user and per-team statistics via services


