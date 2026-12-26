// Languages of the site. English is served without a prefix.
export const SITE_URL = "https://gmedix.online";
export const LOCALES = ["en", "ar", "de", "ru"];
export const DEFAULT_LOCALE = "en";

export const isRtl = (lang) => lang === "ar";

// "/about" + "de" -> "/de/about". External links, anchors and files stay as they are.
export function localePath(href, lang) {
  if (typeof href !== "string" || !href.startsWith("/") || href.startsWith("//")) return href;
  if (lang === DEFAULT_LOCALE) return href;
  return href === "/" ? `/${lang}` : `/${lang}${href}`;
}

// "/de/about" -> "/about"
export function stripLocale(pathname) {
  const path = (pathname || "/").replace(/^\/(en|ar|de|ru)(?=\/|$)/, "");
  return path === "" ? "/" : path;
}
