"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/shadcn/components/ui/button";

export default function TodosError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("Todos");
  useEffect(() => {
    console.error("Failed to load todos:", error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-start gap-4 px-6 py-12">
      <p role="alert">{t("loadError")}</p>
      <Button onClick={reset}>{t("retry")}</Button>
    </main>
  );
}
