"use server";

import { revalidatePath } from "next/cache";
import { hasLocale } from "next-intl";
import { getDb } from "@/db";
import { createTodoService, type TodoResult } from "@/todos";
import { routing } from "@/translation/i18n/routing";

async function mutate(locale: string, operation: () => Promise<TodoResult>): Promise<TodoResult> {
  if (!hasLocale(routing.locales, locale)) {
    return { error: "databaseError" };
  }

  let result: TodoResult;
  try {
    result = await operation();
  } catch (error) {
    console.error("Todo mutation failed:", error);
    return { error: "databaseError" };
  }

  if (result.success) revalidatePath(`/${locale}/todos`);
  return result;
}

export async function createTodo(locale: string, _state: TodoResult, data: FormData) {
  return mutate(locale, () => createTodoService(getDb()).create(data.get("title")));
}

export async function updateTodo(locale: string, id: number, _state: TodoResult, data: FormData) {
  return mutate(locale, () => createTodoService(getDb()).update(id, data.get("title")));
}

export async function setTodoCompleted(locale: string, id: number, completed: boolean) {
  return mutate(locale, () => createTodoService(getDb()).setCompleted(id, completed));
}

export async function deleteTodo(locale: string, id: number) {
  return mutate(locale, () => createTodoService(getDb()).remove(id));
}
