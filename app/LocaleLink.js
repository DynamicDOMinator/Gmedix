"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { localePath } from "./i18n";

// Same as next/link, but keeps the visitor inside the language of the page.
export default function LocaleLink({ href, ...props }) {
  const { lang } = useLanguage();
  return <Link href={localePath(href, lang)} {...props} />;
}
