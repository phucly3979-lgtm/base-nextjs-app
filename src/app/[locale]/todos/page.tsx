import { Suspense } from "react";
import { connection } from "next/server";
import { getTranslations } from "next-intl/server";
import { getDb } from "@/db";
import { createTodoService } from "@/todos";
import { Link } from "@/translation/i18n/navigation";
import { routing, type Locale } from "@/translation/i18n/routing";
import { CreateTodoForm } from "./create-todo-form";
import { TodoItem } from "./todo-item";

async function TodoList({ locale }: { locale: Locale }) {
  await connection();
  const t = await getTranslations("Todos");
  const todos = await createTodoService(getDb()).list();

  return todos.length ? (
    <ul className="space-y-3">
      {todos.map((todo) => <TodoItem key={todo.id} todo={todo} locale={locale} />)}
    </ul>
  ) : <p className="text-muted-foreground">{t("empty")}</p>;
}

export default async function TodosPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = await getTranslations("Todos");

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-12">
      <nav className="flex items-center justify-between gap-4 text-sm" aria-label={t("navigation")}>
        <Link href="/" className="text-muted-foreground hover:text-foreground">{t("home")}</Link>
        <div className="flex gap-3">
          {routing.locales.map((language) => (
            <Link key={language} href="/todos" locale={language} lang={language}
              aria-current={language === locale ? "page" : undefined}
              className={language === locale ? "font-semibold" : "text-muted-foreground hover:text-foreground"}>
              {t(`languages.${language}`)}
            </Link>
          ))}
        </div>
      </nav>
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
        <p className="text-muted-foreground">{t("sharedNotice")}</p>
      </header>
      <CreateTodoForm locale={locale} />
      <Suspense fallback={<p role="status">{t("loading")}</p>}>
        <TodoList locale={locale} />
      </Suspense>
    </main>
  );
}
