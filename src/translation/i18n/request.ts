import * as rootParams from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import en from "@/translation/messages/en.json";
import vi from "@/translation/messages/vi.json";
import { routing } from "./routing";

const messages = { en, vi };

export default getRequestConfig(async ({ locale }) => {
  const requestLocale = locale ?? (await rootParams.locale());
  if (!hasLocale(routing.locales, requestLocale)) {
    notFound();
  }

  return {
    locale: requestLocale,
    messages: messages[requestLocale],
  };
});
