import View from "../guarantee/View";
import { getPage, pageMetadata } from "../../content";

const ROUTE = "/patient-rights";

export async function generateMetadata({ params }) {
  return pageMetadata((await params).lang, ROUTE);
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <View c={getPage(lang, ROUTE)} />;
}
