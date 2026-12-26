import View from "./View";
import { getPage, pageMetadata } from "../../content";

const ROUTE = "/faq";

export async function generateMetadata({ params }) {
  return pageMetadata((await params).lang, ROUTE);
}

export default async function Page({ params }) {
  const { lang } = await params;
  const c = getPage(lang, ROUTE);
  const plain = (text) => text.replace(/\*\*?/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.sections.flatMap((s) => s.blocks).flatMap((b) => b.faq || []).map(({ q, a }) => ({
      "@type": "Question",
      name: plain(q),
      acceptedAnswer: { "@type": "Answer", text: plain(a) },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <View c={c} />
    </>
  );
}
