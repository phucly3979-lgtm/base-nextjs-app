# Base Next.js App

A multilingual Next.js todo app using PostgreSQL and Drizzle ORM.

## Getting started

Requires [Bun](https://bun.sh) and [Docker](https://www.docker.com).

```bash
bun install
docker compose up -d --wait
cp .env.example .env.local
bun run db:migrate
bun run dev
```

Open [localhost:3000/en/todos](http://localhost:3000/en/todos) (or `/vi/todos`).

The todo list is **shared**: anyone with access can view, edit, and delete every
todo. Add authentication before storing private data.

## Files and folders

- [`src/app/`](src/app/) — localized routes, layouts, and todo UI.
- [`src/db/`](src/db/) — database connection and schema.
- [`src/todos/`](src/todos/) — todo service and types.
- [`src/translation/`](src/translation/) — locale configuration and messages.
- [`src/shadcn/`](src/shadcn/) — shared UI components, hooks, and utilities.
- [`src/proxy.ts`](src/proxy.ts) — locale routing middleware.
- [`drizzle/`](drizzle/) — database migrations.
- [`public/`](public/) — static assets.
- [`test/`](test/) — automated tests.
- [`compose.yaml`](compose.yaml) — local PostgreSQL setup.
- [`package.json`](package.json) — dependencies and project scripts.

## Deployment

Set `DATABASE_URL` as a server-side secret (never prefix it with `NEXT_PUBLIC_`).
Back up production data, then run `bun run db:migrate` before serving a new
version. The credentials in `compose.yaml` are for local development only.
