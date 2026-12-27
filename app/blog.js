// Server side: reads the articles in content/blog/<number>/<lang>.md.
// Every language has its own article address (the "url" line of each file).
// Its picture is public/articles/<number>/<the "image" line>, described by "image_alt".
// An article appears only when all its files say "publish: yes".
import fs from "node:fs";
import path from "node:path";
import { LOCALES, SITE_URL, stripLocale } from "./i18n";

const DIR = path.join(process.cwd(), "content/blog");
const PREFIX = "/blog/";

// A picture between two paragraphs: ![description](file.jpg), the file is in public/articles/<number>/.
const PICTURE = /^!\[([^\]]*)\]\(([\w.-]+\.(?:jpe?g|png|webp))\)$/i;

function parse(source, id) {
  const [, head, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = Object.fromEntries(
    head.split("\n").map((line) => {
      const at = line.indexOf(":");
      return [line.slice(0, at).trim(), line.slice(at + 1).trim().replace(/^"|"$/g, "")];
    })
  );
  // Links inside the site are written with the language prefix; LocaleLink adds it itself.
  const text = body.replace(/\]\((\/[^)]*)\)/g, (_, href) => `](${stripLocale(href)})`);
  const blocks = [];
  let h1 = "";
  for (const part of text.trim().split(/\n{2,}/)) {
    const lines = part.split("\n");
    const first = lines[0];
    if (first.startsWith("# ")) h1 = first.slice(2);
    else if (first.startsWith("## ")) blocks.push({ h2: first.slice(3) });
    else if (first.startsWith("### ")) blocks.push({ h3: first.slice(4) });
    else if (first.startsWith("|"))
      blocks.push({ table: lines.filter((l) => !/^\|[\s:|-]+\|$/.test(l)).map((l) => l.split("|").slice(1, -1).map((c) => c.trim())) });
    else if (/^[-*] /.test(first)) blocks.push({ ul: lines.map((l) => l.replace(/^[-*] /, "")) });
    else if (/^\d+\. /.test(first)) blocks.push({ ol: lines.map((l) => l.replace(/^\d+\. /, "")) });
    else if (/^\[[^\]]+\]\(\/consultation\)$/.test(part)) blocks.push({ btn: part.slice(1, part.indexOf("]")) });
    else if (PICTURE.test(part)) {
      const [, alt, file] = part.match(PICTURE);
      blocks.push({ img: { src: `/articles/${id}/${file}`, alt, width: 1600, height: 900 } });
    }
    else blocks.push({ p: lines.join(" ") });
  }
  const route = stripLocale(decodeURIComponent(meta.url));
  return { meta, h1, blocks, route, slug: route.slice(PREFIX.length) };
}

const ids = fs.existsSync(DIR) ? fs.readdirSync(DIR).sort().reverse() : [];
const articles = ids
  .map((id) => ({
    id,
    ...Object.fromEntries(LOCALES.map((l) => [l, parse(fs.readFileSync(path.join(DIR, id, `${l}.md`), "utf8"), id)])),
  }))
  .filter((a) => LOCALES.every((l) => a[l].meta.publish === "yes"));

export const hasBlog = articles.length > 0;

export const articleImage = (article, lang) => {
  const { image, image_alt } = article[lang].meta;
  return image ? { src: `/articles/${article.id}/${image}`, alt: image_alt || article[lang].h1 } : null;
};

export const listArticles = (lang) =>
  articles.map((a) => ({ route: a[lang].route, title: a[lang].h1, desc: a[lang].meta.description, image: articleImage(a, lang) }));

export const getArticle = (lang, slug) => articles.find((a) => a[lang].slug === decodeURIComponent(slug));

export const articleSlugs = (lang) => articles.map((a) => ({ slug: a[lang].slug }));

const address = (article, lang) => (lang === "en" ? "" : `/${lang}`) + encodeURI(article[lang].route);

// The four addresses of each article, for the language buttons.
export const articlePaths = articles.map((a) => Object.fromEntries(LOCALES.map((l) => [l, address(a, l)])));

export const articleUrls = (article) => ({
  ...Object.fromEntries(LOCALES.map((l) => [l, SITE_URL + address(article, l)])),
  "x-default": SITE_URL + address(article, "en"),
});

export const articleSitemap = articles.flatMap((a) => {
  const languages = articleUrls(a);
  return LOCALES.map((l) => ({ url: languages[l], alternates: { languages } }));
});
