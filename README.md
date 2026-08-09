# TechNotes Client

A React admin/employee client for the TechNotes note-tracking API. It provides a public entry page, login, a protected dashboard, note management, and role-restricted user management.

## Features

- Login with persisted/refreshable authentication flow and logout.
- Notes list, create, edit and assignment-oriented note workflow.
- User list/create/edit screens for authorized manager/admin roles.
- Role-aware route guards and Redux Toolkit state management.

## Stack

React, Vite, React Router, Redux Toolkit/React Redux, JWT decoding, Font Awesome and React Spinners.

## Setup

Run `npm install` in this directory. Set `VITE_API_URL` in a local environment file to the matching TechNotes API origin, then run `npm run dev`. `npm run build` creates a production bundle. Do not commit local environment files.

## Application routes

| Route | Purpose |
|---|---|
| `/` | Public landing page |
| `/login` | Employee login |
| `/dash` | Protected dashboard/welcome |
| `/dash/notes` | Notes list |
| `/dash/notes/new` | Create a note |
| `/dash/notes/:id` | Edit a note |
| `/dash/users` | User management, restricted by role |
| `/dash/users/new` | Create a user, restricted by role |
| `/dash/users/:id` | Edit a user, restricted by role |

Role behavior and product requirements are also summarized in `UserStories.md`.

## Related API repository

This client is designed to work with the [TechNotes API](https://github.com/5haled-Wael/techNotes), a separate Express/Mongoose repository that provides the `/auth`, `/users`, and `/notes` routes. Set `VITE_API_URL` to the API origin when running the client.

## Main structure

`src/features/` contains auth, notes and users flows; `src/components/` contains shared layout and guards; `src/app/` and `src/api/` hold application/store and API setup; `src/config/` defines roles and configuration.

No automated test script is defined in the current package manifest.
