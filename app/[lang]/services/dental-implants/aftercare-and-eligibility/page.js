import View from "./View";
import { getPage, pageMetadata } from "../../../../content";

const ROUTE = "/services/dental-implants/aftercare-and-eligibility";

export async function generateMetadata({ params }) {
  return pageMetadata((await params).lang, ROUTE);
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <View c={getPage(lang, ROUTE)} />;
}
