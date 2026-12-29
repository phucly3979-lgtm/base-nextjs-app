import { getTranslations } from "next-intl/server";
import { Button } from "@/shadcn/components/ui/button";
import { Link } from "@/translation/i18n/navigation";
import { routing, type Locale } from "@/translation/i18n/routing";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("HomePage");

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-10 px-6 py-12">
      <nav aria-label={t("languageSelector")} className="flex justify-end gap-3 text-sm">
        {routing.locales.map((supportedLocale) => (
          <Link
            key={supportedLocale}
            href="/"
            locale={supportedLocale}
            lang={supportedLocale}
            aria-current={locale === supportedLocale ? "page" : undefined}
            className={locale === supportedLocale ? "font-semibold" : "text-muted-foreground hover:text-foreground"}
          >
            {t(`languages.${supportedLocale}`)}
          </Link>
        ))}
      </nav>
      <section className="space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">Base Next.js App</p>
          <h1 className="text-4xl font-semibold tracking-tight">{t("todos")}</h1>
          <p className="max-w-xl text-lg text-muted-foreground">{t("description")}</p>
        </div>
        <Button nativeButton={false} render={<Link href="/todos" />} className="h-11 px-5">
          {t("todos")}
        </Button>
      </section>
    </main>
  );
}
