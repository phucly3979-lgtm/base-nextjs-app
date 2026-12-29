"use client";

import { useActionState, useId, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/shadcn/components/ui/button";
import { Input } from "@/shadcn/components/ui/input";
import type { TodoResult } from "@/todos";
import type { Locale } from "@/translation/i18n/routing";
import { createTodo } from "./actions";
import { ErrorMessage } from "./error-message";

const initialState: TodoResult = {};

export function CreateTodoForm({ locale }: { locale: Locale }) {
  const t = useTranslations("Todos");
  const [title, setTitle] = useState("");
  const [state, action, pending] = useActionState(async (previous: TodoResult, data: FormData) => {
    const result = await createTodo(locale, previous, data);
    if (result.success) setTitle("");
    return result;
  }, initialState);
  const id = useId();

  return (
    <form action={action} className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium">{t("newTitle")}</label>
      <div className="flex gap-2">
        <Input
          id={id}
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          maxLength={200}
          disabled={pending}
          aria-invalid={!!state.error}
          aria-describedby={state.error ? `${id}-error` : undefined}
        />
        <Button type="submit" disabled={pending}>{pending ? t("saving") : t("add")}</Button>
      </div>
      <ErrorMessage state={state} id={`${id}-error`} />
    </form>
  );
}
