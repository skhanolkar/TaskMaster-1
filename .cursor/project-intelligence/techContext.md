# Tech Context

## Technologies
- Framework: Next.js (React)
- Language: TypeScript (recommended)
- UI: Material UI (MUI)
- Deployment: Vercel
- Storage (mock API): in-memory with optional `localStorage`/`IndexedDB`
- Testing: Jest, React Testing Library; Playwright/Cypress for E2E
- Tooling: ESLint, Prettier

## Development setup
- Node LTS (v18+ recommended)
- Package manager: npm or pnpm
- Create Next.js app scaffold; integrate MUI theme and baseline
- Configure ESLint/Prettier; enable TypeScript strict mode
- Add testing setup (Jest + RTL) and basic E2E skeleton

## Technical constraints
- No backend or server-side persistence in the initial scope
- Authentication is client-simulated; not production secure
- Mostly client-side rendering due to mock data; SSR used minimally
- SEO: acceptable trade-offs for initial version

## Dependencies (baseline)
- `next`, `react`, `react-dom`
- `@mui/material`, `@mui/icons-material`
- `typescript`, `ts-node` (dev)
- `eslint`, `eslint-config-next`, `prettier` (dev)
- `jest`, `@testing-library/react`, `@testing-library/jest-dom` (dev)
- `playwright` or `cypress` (dev)

## Environments
- Local development: mock API with persisted storage adapter optional
- Preview/Production on Vercel: same client-side mock configuration


