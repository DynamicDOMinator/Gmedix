import { notFound } from "next/navigation";
import ArticleView from "../../../ArticleView";
import { SITE_URL } from "../../../i18n";
import { articleUrls, articleSlugs, getArticle } from "../../../blog";

export const generateStaticParams = ({ params }) => articleSlugs(params.lang);

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const article = getArticle(lang, slug);
  if (!article) notFound();
  const { title, description } = article[lang].meta;
  const languages = articleUrls(article);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: languages[lang], languages },
    openGraph: { title, description, url: languages[lang], siteName: "Gmedix", type: "article", images: ["/hollywood_smile.png"] },
    icons: { icon: "/logo2.png" },
  };
}

export default async function Page({ params }) {
  const { lang, slug } = await params;
  const article = getArticle(lang, slug);
  if (!article) notFound();
  const { h1, blocks, meta } = article[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: h1,
    description: meta.description,
    inLanguage: lang,
    mainEntityOfPage: articleUrls(article)[lang],
    author: { "@type": "Organization", name: "Gmedix", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Gmedix", logo: { "@type": "ImageObject", url: `${SITE_URL}/logo2.png` } },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleView article={{ h1, blocks }} />
    </>
  );
}
