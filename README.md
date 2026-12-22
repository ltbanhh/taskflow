# TaskFlow

TaskFlow is a mobile app for managing tasks and projects. You can create projects, split them into tasks with a status, priority and category, attach files to a task, and follow your daily tasks.

This repository contains the whole system:

| Folder | What it is | Stack |
| --- | --- | --- |
| [`mobile/`](mobile) | Android / iOS app | React Native, Expo, TypeScript |
| [`backend/`](backend) | REST API | NestJS, PostgreSQL, TypeScript |

## Features

- **Accounts**: sign up with an email OTP check, log in, JWT access and refresh tokens, update your profile and avatar.
- **Projects**: create, edit and delete projects (swipe a project to act on it), with a summary of each project's progress.
- **Tasks**: create tasks inside a project, set status / priority / category, and search or filter by status and priority.
- **Attachments**: attach images and files to tasks. Files go to S3-compatible storage through presigned URLs.
- **Daily view**: the tasks due on each day.
- **Onboarding** screens for new users.

## Tech stack

**Mobile (`mobile/`)**
- React Native + Expo, with Expo Router (file-based routing)
- Redux Toolkit for app state, TanStack React Query for server data
- Axios with an API client generated from the backend's OpenAPI spec
- NativeWind (Tailwind CSS) for styling
- Expo SecureStore for tokens, Expo Image Picker for attachments
- Sentry for crash reporting

**Backend (`backend/`)**
- NestJS (TypeScript), split into modules: auth, users, projects, tasks, mail, storage
- PostgreSQL with `pg`; schema changes as `node-pg-migrate` migrations
- Passport JWT auth, bcrypt password hashing
- Nodemailer + Handlebars templates for the sign-up OTP email
- AWS SDK v3 for S3-compatible file storage
- Swagger / OpenAPI docs (`backend/docs/openapi.yaml`)
- Jest unit tests, Sentry error tracking, multi-stage Docker build

## API overview

| Area | Endpoints |
| --- | --- |
| Auth | `POST /auth/sign-up`, `POST /auth/verify-otp`, `POST /auth/log-in` |
| Users | `GET /users/profile` |
| Projects | `GET/POST /projects`, `GET/PATCH/DELETE /projects/:id`, `GET /projects/summaries` |
| Tasks | `GET/POST /projects/:id/tasks`, `GET /tasks`, `GET/PATCH/DELETE /tasks/:id`, `POST /tasks/:id/attachments/bulk` |

The full spec is in [`backend/docs/openapi.yaml`](backend/docs/openapi.yaml).

## Running locally

### Backend

Requirements: Node.js 18+, pnpm, a PostgreSQL database, an SMTP account, and an S3-compatible bucket.

```bash
cd backend
pnpm install
cp .env.example .env        # then fill in your own values
DATABASE_URL=postgres://user:pass@host:5432/db npx node-pg-migrate up   # create the tables
pnpm run start:dev          # API on http://localhost:3000
pnpm run test               # unit tests
```

With Docker:

```bash
cd backend
docker build -t taskflow-be .
docker run --env-file .env -p 3000:3000 taskflow-be
```

### Mobile

Requirements: Node.js 18+, and Expo Go or an Android / iOS emulator.

```bash
cd mobile
npm install
npx expo start
```

The app calls the API URL set in `mobile/src/api/client.ts` (`BASE_URL`). Change it to `http://<your-ip>:3000/` to use a local backend.

## Project structure

```
backend/
  src/
    auth/        sign-up, OTP check, log-in, JWT
    users/       profile
    projects/    projects and progress summaries
    tasks/       tasks and attachments
    mail/        OTP email
    storage/     S3 file storage
    common/      config, exception filters
  migrations/    database migrations
  test/          unit tests
mobile/
  app/           screens and routes (Expo Router)
  src/
    screens/     screen components
    components/  shared UI components
    state/       Redux slices
    hooks/       React Query hooks
    api/         Axios client and generated API code
```
