# Technical Specification: Dark Dashboard + Dashboard Page (Mock API)

## 1. Summary
TaskMaster needs a clear, dark-themed dashboard to visualize task activity and health for individuals and teams without server setup. This feature delivers a `/dashboard` page styled to `design.json`, showing a 14‑day trends chart (tasks created vs completed), a 7‑day completion donut, stat tiles, and a status legend. All data is computed from a client-side mock API backed by in-memory storage with a `localStorage` adapter.

## 2. Goals and Non-goals
- Goals:
  - Implement `/dashboard` with charts, stat cards, and legend per `design.json`.
  - Compute metrics for the current user and their (single) team if present.
  - Integrate a dark theme mapped from `design.json` tokens across components.
  - Ensure accessibility (WCAG 2.1 AA), responsiveness, and quick render times.
- Non-goals:
  - No real backend, real auth, multi-device sync, or realtime updates.
  - No multi-team switching or advanced RBAC.
  - No arbitrary date-range analytics (fixed 14/7-day windows in MVP).
  - No export/import of mock data in MVP (tracked as a backlog item).

## 3. User Stories / Use Cases
- As a logged-in user, I want to see tasks created vs completed recently so I can track productivity trends.
- As a team member, I want team-level stats to assess my team’s momentum.
- As a user, I want a quick “health” indicator to gauge completion performance.
- As a user without a team, I still want a useful personal dashboard with clear empty states.
- As an a11y user, I want keyboard and screen-reader friendly charts and controls.

## 4. Functional Requirements
- Authentication (mock):
  - Client-only session persisted in `localStorage` (`tm_session`).
  - Route guard: unauthenticated users navigating to `/dashboard` are redirected to `/signin`.
- Entities:
  - User: `id`, `email`, `name`, `createdAt`.
  - Team: `id`, `name`, `createdAt`.
  - TeamMembership: `id`, `userId`, `teamId`, `role` ("member"|"admin"), `createdAt`.
  - Task: `id`, `userId`, `teamId?`, `title`, `description?`, `priority` ("low"|"medium"|"high"), `status` ("open"|"done"), `createdAt`, `completedAt?`, `dueAt?`.
- Dashboard metrics:
  - Line chart (14 days, inclusive, user local time):
    - Series A (Tasks Created): count of tasks by `createdAt` date.
    - Series B (Tasks Completed): count of tasks by `completedAt` date.
    - Scope: user-only if no team; user + team aggregation if team exists.
  - Donut (7 days):
    - Window: last 7 days inclusive.
    - Completion rate = completed in window / total (open + completed with createdAt in window).
    - Center shows percent; legend uses status tokens from `design.json`.
  - Stat cards:
    - Open tasks (all currently `status=open` in scope).
    - Completed last 7 days.
    - Overdue tasks (`dueAt` < today and `status=open`).
    - Delta WoW: percent change of completed tasks last 7 days vs preceding 7 days: ((curr - prev) / max(1, prev))×100, clamped to [-100, +∞).
- Scope filter:
  - MVP toggle (user-only vs user+team) appears if the user has a team; defaults to combined.
- Empty states:
  - No tasks: show message and “Create your first task” CTA, styled with `text.muted`.
  - No team: hide team-specific copy; show “Join a team to see team stats.”
- Error handling:
  - On corrupted storage parsing, prompt user to reset data; fallback to in-memory defaults if declined.
  - Unknown task statuses are ignored in aggregates and logged to console in dev.
- Accessibility:
  - All controls tabbable, visible focus ring from tokens.
  - Charts wrapped with `aria-label`, legends represented as lists with labels and counts, tooltips accessible via keyboard-triggered details.

## 5. Non-functional Requirements
- Performance:
  - FCP under 2s on a mid-tier device; dashboard metrics prepared and charts rendered <300ms after session validation.
  - Debounce heavy computations, memoize chart datasets.
- Security/Privacy:
  - Mock environment only; store minimal session info in `localStorage`.
- Reliability:
  - Defensive checks on dates, nulls; graceful handling of partial data.
- Accessibility:
  - WCAG 2.1 AA contrast; keyboard and SR support for charts and toggles.
- Maintainability:
  - Repository + service pattern; domain types centralized; theming isolated.

## 6. Solution Design
- Architectural choices (resolved):
  - Next.js App Router with TypeScript.
  - Material UI for UI components.
  - Recharts for charts (lightweight, composable, themable).
  - date-fns for date math; no timezone libs in MVP (use browser local time).
  - `localStorage` adapter with versioned keys; in-memory fallback.

- High-level data flow
```mermaid
flowchart TD
  UI[Dashboard Page] -->|fetch metrics| StatsService
  StatsService --> TaskService
  TaskService --> StorageAdapter[(localStorage/in-memory)]
  StorageAdapter --> TaskService
  TaskService --> StatsService
  StatsService --> UI
```

- Data model (ER)
```mermaid
erDiagram
  USER ||--o{ TEAM_MEMBERSHIP : has
  TEAM ||--o{ TEAM_MEMBERSHIP : has
  USER ||--o{ TASK : owns
  TEAM ||--o{ TASK : aggregates

  USER { string id string email string name date createdAt }
  TEAM { string id string name date createdAt }
  TEAM_MEMBERSHIP { string id string userId string teamId string role date createdAt }
  TASK { string id string userId string teamId string title string description string priority string status date createdAt date completedAt date dueAt }
```

- Dashboard load sequence
```mermaid
sequenceDiagram
  participant U as User
  participant D as /dashboard
  participant S as SessionService
  participant TS as TaskService
  participant SS as StatsService
  participant SA as StorageAdapter

  U->>D: Navigate to /dashboard
  D->>S: getSession()
  alt not authenticated
    D->>U: redirect /signin
  else authenticated
    D->>TS: listTasks({ scope, window })
    TS->>SA: read("tm_tasks@v1")
    SA-->>TS: Task[]
    D->>SS: computeAll(Task[], now)
    SS-->>D: { lineSeries, donut, stats, delta }
    D->>U: render per design.json
  end
```

- Folder structure (App Router)
- `app/`:
  - `layout.tsx`, `globals.css` (inject design tokens via MUI theme)
  - `dashboard/page.tsx` (charts, cards, filter)
  - `signin/page.tsx`
- `src/`:
  - `domain/types.ts` (User, Team, TeamMembership, Task)
  - `services/sessionService.ts`
  - `services/taskService.ts`
  - `services/statsService.ts`
  - `storage/storageAdapter.ts` (localStorage + memory)
  - `theme/designTokens.ts` (map from `design.json`)
  - `components/dashboard/`:
    - `DashboardCard.tsx`, `StatCard.tsx`, `LineChart.tsx`, `DonutChart.tsx`, `Legend.tsx`, `DeltaBadge.tsx`, `ScopeToggle.tsx`

- Storage and versioning
  - Keys: `tm_version=1`, `tm_users@v1`, `tm_teams@v1`, `tm_team_members@v1`, `tm_tasks@v1`, `tm_session@v1`.
  - On version mismatch, attempt migration; otherwise prompt reset.

- Services (pseudocode signatures)
```
type Scope = { userId: string; teamId?: string; includeTeam: boolean }

taskService.listTasks(scope: Scope, range?: { from?: Date; to?: Date }): Promise<Task[]>
taskService.createTask(input: Omit<Task, "id"|"createdAt">): Promise<Task>
taskService.updateTask(id: string, updates: Partial<Task>): Promise<Task>
taskService.deleteTask(id: string): Promise<void>

statsService.computeLineSeries(tasks: Task[], windowDays: number, now: Date):
  { created: Array<{ date: string; count: number }>,
    completed: Array<{ date: string; count: number }> }

statsService.computeCompletionDonut(tasks: Task[], windowDays: number, now: Date):
  { completed: number; total: number; percent: number }

statsService.computeStatCards(tasks: Task[], now: Date):
  { open: number; completed7: number; overdue: number; deltaWoW: number }

sessionService.getSession(): { userId: string|null; teamId?: string }
sessionService.signIn(email: string, name?: string): { userId: string }
sessionService.signOut(): void
```

- Chart mapping to `design.json`
  - Line: `charts.line.series.visitors` → created; `occupants` → completed.
  - Axes, grid, tooltip colors from `palette.charts`.
  - Donut: ring and center text from `elementStyling.charts.donut`.
  - Cards, borders, radii, shadows from `elementStyling.cards.container` and `shadows`.

- Accessibility notes
  - Provide `aria-label` and summary text for charts.
  - Legend items are buttons/links with `aria-pressed` if toggleable (MVP legend static).
  - Focus ring from tokens: `"focusRing": "0 0 0 3px rgba(59,130,246,0.35)"`.

## 7. Dependencies and Constraints
- Libraries:
  - Next.js (App Router), React, TypeScript, MUI, Recharts, date-fns.
  - Testing: Jest, @testing-library/react/jest-dom, Playwright (or Cypress).
- Constraints:
  - No backend; single-device data per browser profile.
  - Single team membership in MVP; future extension requires UI changes.
  - Design fidelity must adhere to `design.json`.

## 8. Risks and Mitigations
- Mock data doesn’t reflect prod scale:
  - Seed generator with 1k+ tasks; profile chart rendering.
- Data loss if storage cleared:
  - UI notice; add export/import to backlog; detect and prompt on missing keys.
- Metric ambiguity:
  - Definitions fixed above; include info tooltips on cards and chart headers.
- Theme inconsistencies:
  - Single theme module reading `design.json`; component tokens sourced centrally.

## 9. Testing & Acceptance Criteria
- Unit tests:
  - Line series bins per day; handles empty, mixed statuses, and boundary dates.
  - Donut math with zero totals, 100% completion, partial completion.
  - Stat cards: overdue logic, WoW delta at boundaries (prev=0).
- Component tests:
  - `StatCard`/`DashboardCard` render correct styles (tokens) and values for known seeds.
  - `ScopeToggle` changes aggregation and recomputes data.
- E2E (Playwright):
  - Unauthed redirect from `/dashboard` to `/signin`.
  - Authed dashboard shows expected metrics for seeded dataset.
  - Responsive layout at 360px, 768px, 1280px; no content overflow.
  - Keyboard-only navigation reaches all interactive elements; visible focus.
- Acceptance Criteria:
  - `/dashboard` renders line and donut matching `design.json` colors, borders, radii, shadows.
  - Metrics computed over 14-day (line) and 7-day (donut) windows using local time.
  - Stat tiles show open, completed7, overdue, and WoW delta per definitions.
  - Empty states render per spec; errors degrade gracefully.
  - Lighthouse a11y score ≥ 90 on `/dashboard`.

## 10. Impact Assessment
- Users: Immediate, meaningful insights; clear visual hierarchy; no setup required.
- System: Low-risk (client-only), fast iteration, zero backend cost.
- Cost/Benefit: Small build cost; strong UX uplift; sets groundwork for a future backend.

## 11. Open Questions (Resolved)
- Router: App Router (Next.js) with TypeScript.
- Chart library: Recharts.
- WoW delta: ((current7d − previous7d) / max(1, previous7d))×100, clamped.
- Team membership: Single team per user in MVP; future multi-team via a switcher.
- Date range picker: Not in MVP; backlog item.
- Export/import mock data: Not in MVP; backlog item with hidden dev route later.
- Timezone: Use user’s local timezone (no extra libs in MVP).

