import { desc, eq } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import * as schema from "@/db/schema";
import { todos } from "@/db/schema";

export type Todo = typeof todos.$inferSelect;
export type TodoError = "invalidTitle" | "invalidId" | "invalidStatus" | "notFound" | "databaseError";
export type TodoResult = { error?: TodoError; success?: boolean };

function validId(id: unknown): id is number {
  return typeof id === "number" && Number.isInteger(id) && id > 0 && id <= 2147483647;
}

function validTitle(title: unknown): title is string {
  return typeof title === "string" && title.trim().length > 0 && title.trim().length <= 200;
}

export function createTodoService(db: PgDatabase<PgQueryResultHKT, typeof schema>) {
  return {
    list() {
      return db.select().from(todos).orderBy(desc(todos.createdAt), desc(todos.id));
    },
    async create(title: unknown): Promise<TodoResult> {
      if (!validTitle(title)) return { error: "invalidTitle" };
      await db.insert(todos).values({ title: title.trim() });
      return { success: true };
    },
    async update(id: unknown, title: unknown): Promise<TodoResult> {
      if (!validId(id)) return { error: "invalidId" };
      if (!validTitle(title)) return { error: "invalidTitle" };
      const rows = await db.update(todos).set({ title: title.trim(), updatedAt: new Date() })
        .where(eq(todos.id, id)).returning({ id: todos.id });
      return rows.length ? { success: true } : { error: "notFound" };
    },
    async setCompleted(id: unknown, completed: unknown): Promise<TodoResult> {
      if (!validId(id)) return { error: "invalidId" };
      if (typeof completed !== "boolean") return { error: "invalidStatus" };
      const rows = await db.update(todos).set({ completed, updatedAt: new Date() })
        .where(eq(todos.id, id)).returning({ id: todos.id });
      return rows.length ? { success: true } : { error: "notFound" };
    },
    async remove(id: unknown): Promise<TodoResult> {
      if (!validId(id)) return { error: "invalidId" };
      const rows = await db.delete(todos).where(eq(todos.id, id)).returning({ id: todos.id });
      return rows.length ? { success: true } : { error: "notFound" };
    },
  };
}
