"use client";

import { useActionState, useId, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/shadcn/components/ui/button";
import { Input } from "@/shadcn/components/ui/input";
import type { Todo, TodoResult } from "@/todos";
import type { Locale } from "@/translation/i18n/routing";
import { deleteTodo, setTodoCompleted, updateTodo } from "./actions";
import { ErrorMessage } from "./error-message";

const initialState: TodoResult = {};

export function TodoItem({ todo, locale }: { todo: Todo; locale: Locale }) {
  const t = useTranslations("Todos");
  const [title, setTitle] = useState(todo.title);
  const [editState, editAction, editing] = useActionState(updateTodo.bind(null, locale, todo.id), initialState);
  const [toggleState, toggleAction, toggling] = useActionState(
    setTodoCompleted.bind(null, locale, todo.id, !todo.completed),
    initialState,
  );
  const [deleteState, deleteAction, deleting] = useActionState(deleteTodo.bind(null, locale, todo.id), initialState);
  const id = useId();

  return (
    <li className="space-y-3 rounded-lg border p-4">
      <p className="text-sm text-muted-foreground">{todo.completed ? t("completed") : t("active")}</p>
      <form action={editAction} className="space-y-2">
        <label htmlFor={id} className="sr-only">{t("editTitle", { title: todo.title })}</label>
        <div className="flex gap-2">
          <Input
            id={id}
            name="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            maxLength={200}
            disabled={editing}
            aria-invalid={!!editState.error}
            aria-describedby={editState.error ? `${id}-edit-error` : undefined}
            className={todo.completed ? "line-through" : undefined}
          />
          <Button type="submit" variant="outline" disabled={editing}>{editing ? t("saving") : t("save")}</Button>
        </div>
        <ErrorMessage state={editState} id={`${id}-edit-error`} />
      </form>
      <div className="flex flex-wrap gap-2">
        <form action={toggleAction}>
          <Button
            type="submit"
            variant="secondary"
            disabled={toggling}
            aria-label={t(todo.completed ? "markActiveLabel" : "markCompletedLabel", { title: todo.title })}
          >
            {toggling ? t("saving") : t(todo.completed ? "markActive" : "markCompleted")}
          </Button>
          <ErrorMessage state={toggleState} id={`${id}-toggle-error`} />
        </form>
        <form action={deleteAction}>
          <Button
            type="submit"
            variant="destructive"
            disabled={deleting}
            aria-label={t("deleteLabel", { title: todo.title })}
          >
            {deleting ? t("deleting") : t("delete")}
          </Button>
          <ErrorMessage state={deleteState} id={`${id}-delete-error`} />
        </form>
      </div>
    </li>
  );
}
