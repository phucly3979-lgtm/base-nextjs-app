import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import * as schema from "@/db/schema";
import { createTodoService } from "@/todos/service";

let database: PGlite;
let server: PGLiteSocketServer;
let client: postgres.Sql;
let service: ReturnType<typeof createTodoService>;

beforeEach(async () => {
  database = new PGlite();
  server = new PGLiteSocketServer({ db: database, host: "127.0.0.1", port: 0 });
  await server.start();
  client = postgres(`postgres://postgres:postgres@${server.getServerConn()}/postgres`, {
    onnotice: (notice) => {
      if (notice.severity !== "DEBUG") console.warn(notice);
    },
  });
  await migrate(drizzle(client), { migrationsFolder: "./drizzle" });
  service = createTodoService(drizzle(client, { schema }));
});

afterEach(async () => {
  await client.end();
  await server.stop();
  await database.close();
});

describe("todo service", () => {
  test("creates, lists, edits, completes, reopens, and deletes a persisted todo", async () => {
    expect(await service.list()).toEqual([]);
    expect(await service.create("  Buy milk  ")).toEqual({ success: true });

    const [todo] = await createTodoService(drizzle(client, { schema })).list();
    expect(todo.title).toBe("Buy milk");
    expect(todo.completed).toBe(false);
    expect(todo.createdAt).toBeInstanceOf(Date);
    expect(todo.updatedAt).toBeInstanceOf(Date);

    expect(await service.update(todo.id, "  Buy oat milk  ")).toEqual({ success: true });
    expect(await service.setCompleted(todo.id, true)).toEqual({ success: true });
    expect((await service.list())[0]).toMatchObject({ title: "Buy oat milk", completed: true });
    expect(await service.setCompleted(todo.id, false)).toEqual({ success: true });
    expect((await service.list())[0].completed).toBe(false);
    expect(await service.remove(todo.id)).toEqual({ success: true });
    expect(await service.list()).toEqual([]);
  });

  test("rejects invalid titles, identifiers and completion status", async () => {
    for (const title of ["", "  ", "x".repeat(201), null]) {
      expect(await service.create(title)).toEqual({ error: "invalidTitle" });
    }
    expect(await service.create("x".repeat(200))).toEqual({ success: true });
    const [todo] = await service.list();
    expect(await service.update(todo.id, " ")).toEqual({ error: "invalidTitle" });
    for (const id of [0, -1, 1.5, 2147483648, "1"]) {
      expect(await service.remove(id)).toEqual({ error: "invalidId" });
    }
    expect(await service.setCompleted(todo.id, "true")).toEqual({ error: "invalidStatus" });
    expect((await service.list())[0].title).toBe("x".repeat(200));
  });

  test("reports missing records for all mutations", async () => {
    expect(await service.update(1, "Missing")).toEqual({ error: "notFound" });
    expect(await service.setCompleted(1, true)).toEqual({ error: "notFound" });
    expect(await service.remove(1)).toEqual({ error: "notFound" });
  });
});
