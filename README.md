# Base Next.js App

Multilingual todo app built with Next.js, PostgreSQL, and Drizzle ORM.

🐳 Start with Docker Compose:

```bash
docker compose --profile app up -d --build --wait
```

🚀 Open [localhost:3000/en/todos](http://localhost:3000/en/todos). Dependencies
and migrations run automatically; rebuild after changes (no hot reload).

🛑 Stop the stack (database data is retained):

```bash
docker compose --profile app down
```

⚠️ Todos are shared; add authentication before storing private data.
