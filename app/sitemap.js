import { LOCALES, SITE_URL, localePath } from "./i18n";
import { ROUTES, languageUrls } from "./content";
import { articleSitemap, hasBlog } from "./blog";

export default function sitemap() {
  const pages = ROUTES.filter((route) => hasBlog || route !== "/blog").flatMap((route) =>
    LOCALES.map((lang) => ({
      url: SITE_URL + localePath(route, lang),
      alternates: { languages: languageUrls(route) },
    }))
  );
  return [...pages, ...articleSitemap];
}
