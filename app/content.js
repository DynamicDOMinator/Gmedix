// Server side: texts and search engine data for each page and language.
import { notFound } from "next/navigation";
import { LOCALES, SITE_URL, DEFAULT_LOCALE, localePath } from "./i18n";
import en from "../content/en.json";
import ar from "../content/ar.json";
import de from "../content/de.json";
import ru from "../content/ru.json";
import siteEn from "../content/site.en";
import siteAr from "../content/site.ar";
import siteDe from "../content/site.de";
import siteRu from "../content/site.ru";

const main = { en, ar, de, ru };
const site = { en: siteEn, ar: siteAr, de: siteDe, ru: siteRu };
const OG_LOCALE = { en: "en_GB", ar: "ar_AR", de: "de_DE", ru: "ru_RU" };

export const getUi = (lang) => site[lang]?.ui;

export function getPage(lang, route) {
  const page = main[lang]?.[route];
  const extra = site[lang]?.pages?.[route];
  if (!page && !extra) notFound();
  return { ...page, ...extra, meta: { ...page?.meta, ...extra?.meta } };
}

// Every page that exists, for the sitemap.
export const ROUTES = [...new Set([...Object.keys(main.en), ...Object.keys(site.en.pages)])];

export const languageUrls = (route) => ({
  ...Object.fromEntries(LOCALES.map((l) => [l, SITE_URL + localePath(route, l)])),
  "x-default": SITE_URL + localePath(route, DEFAULT_LOCALE),
});

export function pageMetadata(lang, route) {
  const { title, desc } = getPage(lang, route).meta;
  const url = SITE_URL + localePath(route, lang);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: desc,
    alternates: { canonical: url, languages: languageUrls(route) },
    openGraph: {
      title,
      description: desc,
      url,
      siteName: "Gmedix",
      type: "website",
      locale: OG_LOCALE[lang],
      images: ["/hollywood_smile.png"],
    },
    icons: { icon: "/gmedix-fav.png" },
  };
}

// Texts around the two forms, from the "form" section of the consultation page:
// consent, second (optional) box, note under the button, button, success, error.
export function formTexts(lang) {
  const { blocks } = main[lang]["/consultation"].sections[0];
  const notes = blocks.filter((b) => b.p).map(({ p }) => {
    const [, bold, rest] = p.match(/^\*\*(.+?)\*\*\s*([\s\S]*)$/); // "**Label:** text" or "**Label: text.** text"
    return `${bold.slice(bold.indexOf(":") + 1).trim()} ${rest}`.trim();
  });
  const [consent, , under, success, error] = notes;
  return { consent, under, success, error, submit: blocks.find((b) => b.btn).btn };
}
