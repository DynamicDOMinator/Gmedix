import View from "./View";
import { formTexts, getPage, pageMetadata } from "../../content";

const ROUTE = "/upload-photos-or-xray";

export async function generateMetadata({ params }) {
  return pageMetadata((await params).lang, ROUTE);
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <View c={{ ...getPage(lang, ROUTE), ...formTexts(lang) }} />;
}
