import { sql } from "drizzle-orm";
import { boolean, check, integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

export const todos = pgTable(
  "todos",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    title: varchar({ length: 200 }).notNull(),
    completed: boolean().notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [check("todos_title_not_blank", sql`length(trim(${table.title})) > 0`)],
);
