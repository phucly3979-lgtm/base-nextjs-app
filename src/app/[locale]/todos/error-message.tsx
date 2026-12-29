"use client";

import { useTranslations } from "next-intl";
import type { TodoResult } from "@/todos";

export function ErrorMessage({ state, id }: { state: TodoResult; id: string }) {
  const t = useTranslations("Todos");
  return state.error ? (
    <p id={id} role="alert" className="text-sm text-destructive">
      {t(`errors.${state.error}`)}
    </p>
  ) : null;
}
