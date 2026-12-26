import View from "./View";
import { getPage, pageMetadata, ROUTES } from "../../../content";

const PREFIX = "/services/";

export const generateStaticParams = () =>
  ROUTES.filter((r) => r.startsWith(PREFIX) && !r.startsWith("/services/dental-implants"))
    .map((r) => ({ slug: r.slice(PREFIX.length) }));

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  return pageMetadata(lang, PREFIX + slug);
}

export default async function Page({ params }) {
  const { lang, slug } = await params;
  return <View c={getPage(lang, PREFIX + slug)} />;
}
