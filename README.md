# Team Tasks Dashboard

A responsive React app for tracking a team's tasks and completion progress.

**Live demo:**(https://team-tasks-dashboard-tawny.vercel.app)

## Features

- **Dashboard:** total users, completed and pending tasks, overall progress, and the top 5 users by completion rate.
- **Users:** a card for each team member with their progress, plus search by name.
- **User details:** contact info, company, city, and a task list filtered by All, Completed, or Pending.
- **Clear UI states:** loading, error with retry, and empty results.
- **Responsive design:** works on mobile and desktop, with a hamburger menu on small screens.

## Tech Stack

- React, TypeScript, and Vite
- Redux Toolkit and React Redux
- React Router
- Axios
- Tailwind CSS

## Getting Started

**Prerequisites:** Node.js 20.19+ or 22.12+


npm install
npm run dev


The app runs at `http://localhost:5173`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint the codebase |

## Routes

| Path | Page |
|---|---|
| `/` | Dashboard |
| `/users` | Users list |
| `/users/:id` | User details |
| `*` | Not found |

## Project Structure

```
src/
├── components/   Reusable UI components
├── pages/        Route-level pages
├── redux/        Store and slices
├── types.ts      Shared TypeScript types
├── utils.ts      Stats and initials helpers
├── App.tsx       Data loading and routing
└── main.tsx      Entry point
```

## API

Data comes from [JSONPlaceholder](https://jsonplaceholder.typicode.com) (read-only):

- `GET /users`
- `GET /todos`

Each task is linked to its owner by `todo.userId === user.id`.

**Completion rate** = completed tasks ÷ all of the user's tasks × 100
