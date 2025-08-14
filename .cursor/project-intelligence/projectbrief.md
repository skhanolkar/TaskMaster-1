# TaskMaster — Project Brief

## Overview
TaskMaster is a web application to manage personal to-do lists with lightweight team collaboration. Users can sign up, sign in, and manage prioritized tasks, while teams can view collective statistics. The initial release stores data via a client-side mock API and deploys the frontend on Vercel using a Next.js + Material UI stack.

## Objectives (Scope)
- Authentication and session lifecycle: sign up, sign in, sign out
- Personal to-do management for logged-in users
  - Create, read, update, delete tasks
  - Priority levels
  - Mark as done and adjust completion date
- Team membership for users
- Dashboard providing statistics for the logged-in user and their team(s)
- Client-side data storage via a mock API
- Frontend built with Next.js and Material UI; deployed on Vercel

## Non-Goals (Out of Scope for initial releases)
- Persistent server-side backend or database
- Third-party integrations (calendars, project tools, etc.)
- Advanced access control (beyond basic user/team membership)
- Real-time collaboration features
- Push notifications and email digests
- Native mobile apps

## Success Criteria
- Users can register, authenticate, and manage tasks end-to-end entirely client-side
- Teams can be created/joined and related dashboard statistics are visible
- Deployed and accessible on Vercel
- Clear, consistent UX using Material UI

## Key Users and Personas
- Individual user: Manages a personal to-do list with priorities and completion tracking
- Team member: Participates in a team and views team-level dashboard statistics

## Deliverables
- Deployed Next.js app on Vercel
- Client-side mock API and data persistence mechanism
- Documentation for setup, development, and deployment
- Baseline automated tests for critical flows (auth, task CRUD)

## Milestones (Proposed)
1. Foundations: project scaffold, UI kit integration, routing, lint/test setup
2. Auth flows: sign up, sign in, sign out (client-side)
3. To-do core: models, mock API, CRUD, priority, completion date
4. Teams: join/leave team, team data model, link tasks to users/teams
5. Dashboard: user and team-level statistics
6. Polish: accessibility, responsive design, tests, docs, deploy

# Project Brief — TaskMaster

## Overview
TaskMaster is a web application for managing personal to‑do lists with optional team collaboration and dashboards. It enables users to sign up, sign in, manage prioritized tasks, collaborate within teams, and view useful statistics. Data, authentication, and APIs are provided by Supabase. The frontend is built with Next.js using Material UI and deployed on Vercel.

## Goals and Scope
- Deliver a secure, responsive web app where:
  - Users can sign up, log in, and log out
  - Authenticated users can view, create, update, prioritize, and complete to‑do items
  - Users can belong to teams to collaborate on tasks
  - A dashboard surfaces stats for the signed‑in user and their team(s)
- Use Supabase for data storage, authentication, and APIs
- Build the frontend with Next.js and Material UI; deploy on Vercel

## Out of Scope (Initial Phase)
- Native mobile apps
- Offline-first capabilities
- Complex role-based access beyond basic team membership
- Third‑party integrations (e.g., Slack/Jira) beyond Supabase

## Success Criteria
- Users can complete the full auth flow and reliably stay signed in across sessions
- Core to‑do operations (create, read, update, delete, prioritize, complete) are reliable and fast
- Teams and memberships are manageable; permissions prevent data leaks across teams
- Dashboard shows accurate, useful statistics for both the user and team(s)
- Deployed on Vercel with automated builds; environment secrets managed securely

## Constraints and Assumptions
- Storage and APIs are on Supabase (Postgres + PostgREST/Edge Functions + Auth)
- Frontend is Next.js with Material UI (MUI)
- Deployment is on Vercel
- Authentication leverages Supabase Auth

## Primary Users
- Individual users managing personal to‑dos
- Users who are members of one or more teams requiring shared visibility

## High‑Level Features (from README)
1. User Management (sign up, login, logout)
2. Personal to‑do list (priorities, mark done, edit completion date)
3. Team membership
4. Dashboard statistics for the user and team
5. Data stored in Supabase; APIs also on Supabase


