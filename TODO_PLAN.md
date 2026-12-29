# Todo List CRUD Plan

## Scope

Build a shared todo list at `/en/todos` and `/vi/todos`. Without
authentication, anyone who can access the app can view and modify every
todo. Add authentication and ownership before storing private data.

## Implementation

1. **Set up PostgreSQL and Drizzle**
   - Add Drizzle ORM, Drizzle Kit, and a PostgreSQL driver.
   - Configure a server-only `DATABASE_URL`, database connection, Drizzle
     configuration, and Bun scripts for generating and applying migrations.
2. **Create the schema**
   - Define a `todos` table with an ID, required title, completion status,
     creation timestamp, and update timestamp.
   - Generate and apply a versioned migration.
3. **Implement server operations**
   - Use a Server Component to list todos and Server Actions to create, edit,
     toggle completion, and delete them.
   - Validate inputs on the server, handle missing records, surface errors,
     and refresh the list after successful mutations.
4. **Build the interface**
   - Add the localized todo page using existing shadcn components.
   - Include accessible controls and loading, empty, validation, and error
     states.
5. **Add translations**
   - Add matching English and Vietnamese messages in
     [en.json](src/translation/messages/en.json) and
     [vi.json](src/translation/messages/vi.json).
6. **Verify**
   - Add focused tests for CRUD operations, invalid input, and missing records.
   - Verify data persists after refresh and both locales work.
   - Run lint and build.
7. **Document setup**
   - Update [README.md](README.md) with PostgreSQL setup, environment
     variables, migration commands, and deployment requirements.
