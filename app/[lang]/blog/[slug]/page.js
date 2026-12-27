import { notFound } from "next/navigation";
import ArticleView from "../../../ArticleView";
import { SITE_URL } from "../../../i18n";
import { getPage } from "../../../content";
import { articleImage, articleUrls, articleSlugs, getArticle, listArticles } from "../../../blog";

// Under each article: the newest other articles, then these pages until there are three cards.
const READ_NEXT = 3;
const PAGES = ["/services/dental-implants", "/medical-tourism/patient-journey", "/patient-rights"];

const readNext = (lang, route) =>
  [
    ...listArticles(lang).filter((a) => a.route !== route),
    ...PAGES.map((page) => {
      const { name, meta } = getPage(lang, page);
      return { route: page, title: name, desc: meta.desc };
    }),
  ].slice(0, READ_NEXT);

export const generateStaticParams = ({ params }) => articleSlugs(params.lang);

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const article = getArticle(lang, slug);
  if (!article) notFound();
  const { title, description } = article[lang].meta;
  const languages = articleUrls(article);
  const image = articleImage(article, lang);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: languages[lang], languages },
    openGraph: { title, description, url: languages[lang], siteName: "Gmedix", type: "article", images: [image ? { url: image.src, alt: image.alt } : "/hollywood_smile.png"] },
    icons: { icon: "/gmedix-fav.png" },
  };
}

export default async function Page({ params }) {
  const { lang, slug } = await params;
  const article = getArticle(lang, slug);
  if (!article) notFound();
  const { h1, blocks, meta, route } = article[lang];
  const image = articleImage(article, lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: h1,
    description: meta.description,
    ...(image && { image: SITE_URL + image.src }),
    inLanguage: lang,
    mainEntityOfPage: articleUrls(article)[lang],
    author: { "@type": "Organization", name: "Gmedix", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Gmedix", logo: { "@type": "ImageObject", url: `${SITE_URL}/gmedix-logo.png` } },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleView article={{ h1, blocks, image }} next={readNext(lang, route)} />
    </>
  );
}
