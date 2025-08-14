# Active Context

## Current focus
- Establish project intelligence documentation and working practices
- Prepare frontend scaffolding with Next.js and Material UI
- Define data models for users, tasks, and teams suitable for a client-side mock API
- Map initial routes and navigation: auth, tasks, teams, dashboard

## Recent changes
- Created `./.cursor/project-intelligence` with core documentation files
- Captured scope and product goals from the repository README

## Next steps
1. Scaffold Next.js app and integrate Material UI theme
2. Implement client-side auth flows (sign up/in/out) with mock persistence
3. Build to-do module: models, mock API, CRUD UI, priorities, completion date
4. Implement team membership flows and team data model
5. Create dashboard views for user and team statistics
6. Add baseline tests (auth and task flows) and CI-ready scripts
7. Prepare deployment pipeline to Vercel and document environment needs

## Active decisions
- Storage: client-side mock API for initial releases
- Hosting: Vercel for the frontend
- Design system: Material UI

## Open questions / considerations
- State management approach (Context/Reducer vs. lightweight store)
- App Router vs. Pages Router in Next.js (prefer App Router if starting fresh)
- TypeScript adoption (recommended) and typing strategy for domain models
- Dashboard metrics definition and calculation rules


