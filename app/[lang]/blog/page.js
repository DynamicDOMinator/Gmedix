import { notFound } from "next/navigation";
import View from "./View";
import { getPage, pageMetadata } from "../../content";
import { hasBlog, listArticles } from "../../blog";

const ROUTE = "/blog";

export async function generateMetadata({ params }) {
  if (!hasBlog) notFound();
  return pageMetadata((await params).lang, ROUTE);
}

export default async function Page({ params }) {
  if (!hasBlog) notFound();
  const { lang } = await params;
  return <View c={getPage(lang, ROUTE)} articles={listArticles(lang)} />;
}
