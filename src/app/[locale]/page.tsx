import Image from "next/image";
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
    <div className="flex flex-col flex-1 items-center justify-center bg-muted font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-16 px-8 bg-background sm:items-start sm:px-16 sm:py-32">
        <div className="flex w-full items-center justify-between">
          <Image
            className="dark:invert h-5 w-25"
            src="/next.svg"
            alt={t("nextLogoAlt")}
            width={100}
            height={20}
          />
          <nav aria-label={t("languageSelector")} className="flex gap-3 text-sm">
            {routing.locales.map((supportedLocale) => (
              <Link
                key={supportedLocale}
                href="/"
                locale={supportedLocale}
                lang={supportedLocale}
                aria-current={locale === supportedLocale ? "page" : undefined}
                className={
                  locale === supportedLocale
                    ? "font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }
              >
                {t(`languages.${supportedLocale}`)}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-foreground">
            {t.rich("title", {
              code: (chunks) => (
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-2xl">
                  {chunks}
                </code>
              ),
            })}
          </h1>
          <p className="max-w-md text-lg leading-8 text-muted-foreground">
            {t("description")}{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-foreground"
            >
              {t("templates")}
            </a>{" "}
            {t("or")}{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-foreground"
            >
              {t("learning")}
            </a>{" "}
            {t("center")}
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <Button
            nativeButton={false}
            render={
              <a
                href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="h-12 w-full gap-2 rounded-full px-5 text-base md:w-40"
          >
            <Image
              className="dark:invert h-3.5 w-4"
              src="/vercel.svg"
              alt={t("vercelLogoAlt")}
              width={16}
              height={14}
            />
            {t("deploy")}
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={
              <a
                href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="h-12 w-full rounded-full px-5 text-base md:w-40"
          >
            {t("documentation")}
          </Button>
        </div>
      </main>
    </div>
  );
}
