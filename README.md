# Lessonhouse

App for online lessons and calls

## Features

- 3 user types `admin` `teacher` `student`
- Students and teacher can see each other
- Chat between students and teachs
- Chat in meeting
- Safe meeting as option
- Dark mode support
- Meeting calendar and teachers availability
- Payment before meeting if is needs to be payid and money amount

## Development

Install dependencies and run development server

```sh
bun install
bun dev
```

- `bun zip` is for zippig project

Default `.env.local`

```txt
APP_URL=http://localhost:3000
DEMO=0
ADMIN_PASSWORD=admin1
```

### Scripting

Is important to always use explicit names for everything (variables, functions, classes and types)
Format with `bun fmt`

## Local test setup

Copy .env.example to .env.local before starting the development server for demo mode. Open http://localhost:3000 and use separate browser profiles for student, teacher and admin. Demo passwords default to lessonhouse. ADMIN_PASSWORD overrides the demo admin password. Run `bun smoke.mjs` on a fresh demo to test authorization, booking, private messages and room chat.

For real accounts, copy `.env.example` to `.env.local` beside package.json. Set `DEMO=0` and fill in `ADMIN_PASSWORD` with a unique password (6–200 characters). Restart the server and sign in as `admin`. Changing this value and restarting updates the existing admin password and invalidates previous admin sessions on first database access. Leaving it blank preserves an existing non-demo password. Keep .env.local private. Register student accounts and use the admin dashboard to promote teachers. Existing user roles migrate to student on startup.

Set a lesson price of 0 for immediate free booking. Positive prices are whole US dollars. Configure STRIPE_SECRET_KEY and APP_URL for Stripe Checkout. Use HTTPS for deployed video and configure ICE_SERVERS with TURN for networks where direct connections fail. Record with permission and use Stop & save to download locally.

Run `bun run build` then `bun start` for production. Use persistent storage for lessons.sqlite. Keep a separate backup before upgrading. The source ZIP excludes databases, local environment files, dependencies, lockfile and build output.
