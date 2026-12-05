# Scho

A full-stack personal organization application for capturing and managing tasks, text notes, and saved links in one centralized platform.

## Overview

Scho is designed to simplify personal organization by providing a dedicated space to capture, organize, and retrieve everyday information.

Inspired by the limitations of using messaging applications as personal storage tools, Scho aims to provide a lightweight and accessible alternative for managing information across desktop and mobile devices.

## Features

- **Quick Capture & Inbox** — Save text and links in a centralized inbox. Links are detected automatically.
- **Task Management** — Create, edit, complete, and delete tasks, with optional deadlines.
- **Inbox-to-Task Conversion** — Turn any captured item into a task.
- **Search, Filter & Sort** — Find inbox items and tasks quickly, with pagination for long lists.
- **Dashboard** — See task and inbox statistics, capture items, view upcoming tasks, and track task progress.
- **Account Settings** — Update account information and change your password.
- **Authentication** — Private accounts, so your information is accessible only to you.
- **Responsive Layout** — Works on phones, tablets, and desktops, with a sidebar on wider screens and a bottom navigation bar on phones.

## Tech Stack

| Layer          | Technology        |
| -------------- | ----------------- |
| Language       | TypeScript        |
| Framework      | Next.js 16        |
| Styling        | Tailwind CSS 4    |
| Database       | PostgreSQL        |
| ORM            | Prisma 7          |
| Authentication | Auth.js v5 (beta) |
| Validation     | Zod 4             |
| Unit Testing   | Vitest            |
| E2E Testing    | Playwright        |
| Deployment     | Vercel            |

## Recommended VS Code Extensions

- **Better Comments** (optional) — Provides syntax highlighting for comment annotations such as `*`, `!`, `?`, and `TODO`, improving code readability.

## Getting Started

### Prerequisites

Ensure the following are installed:

- Node.js 20.9 or later
- pnpm
- PostgreSQL

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/dreyyan/scho.git
   cd scho
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Create a `.env` file in the project root with the following variables:

   | Variable            | Description                                     |
   | ------------------- | ----------------------------------------------- |
   | `DATABASE_URL`      | PostgreSQL connection string for development    |
   | `AUTH_SECRET`       | Secret used by Auth.js to sign sessions         |
   | `PORT`              | Port for the development server (e.g. `3000`)   |
   | `TEST_DATABASE_URL` | PostgreSQL connection string for tests          |
   | `TEST_EMAIL`        | Email of the test user used by the E2E tests    |
   | `TEST_PASSWORD`     | Password of the test user used by the E2E tests |

   You can generate an `AUTH_SECRET` with:

   ```bash
   pnpm dlx auth secret
   ```

4. Set up the database:

   ```bash
   pnpm exec prisma migrate dev
   pnpm exec prisma generate
   ```

   To check the connection, run `pnpm db:test`.

5. Start the development server:

   ```bash
   pnpm dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command              | Description                                     |
| -------------------- | ----------------------------------------------- |
| `pnpm dev`           | Start the development server                    |
| `pnpm build`         | Create a production build                       |
| `pnpm start`         | Start the production server after building      |
| `pnpm lint`          | Run ESLint                                      |
| `pnpm typecheck`     | Generate route types and check TypeScript types |
| `pnpm format`        | Format all files with Prettier                  |
| `pnpm format:check`  | Check formatting without changing files         |
| `pnpm check`         | Run the format check, lint, and type check      |
| `pnpm fix`           | Format files and fix lint issues                |
| `pnpm test`          | Run unit and integration tests in watch mode    |
| `pnpm test:run`      | Run unit and integration tests once             |
| `pnpm test:e2e`      | Run the E2E tests                               |
| `pnpm test:e2e:ui`   | Run the E2E tests in Playwright's UI mode       |
| `pnpm db:test`       | Test the database connection                    |
| `pnpm db:seed:tasks` | Seed the database with sample tasks             |

### Development Milestones

- [x] Software Project Planning
- [x] Project Setup
- [x] Wireframe
- [x] Authentication
- [x] Page Navigation & Task Management
- [x] Quick Capture & Inbox
- [x] Settings
- [x] Dashboard & Polishing
- [x] Finalize Software Project Plan
- [x] Deployment

## Links

- **Documentation:** [Scho — Software Project Plan](https://docs.google.com/document/d/1GzHNib61uVD3W82EIjG2NSWoP_l_TJ0RdUnUWVN1pA4)
- **Live Application:** [Scho](https://scho-nine.vercel.app)

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
