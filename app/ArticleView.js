"use client";

import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Link from "./LocaleLink";
import { Blocks } from "./Sections";
import { useLanguage } from "./LanguageContext";

// Article page, in the card style of the legal pages.
export default function ArticleView({ article }) {
  const { t } = useLanguage();
  const groups = [];
  article.blocks.forEach((b) => {
    if (b.h2 || !groups.length) groups.push({ h: b.h2, blocks: [] });
    if (!b.h2) groups.at(-1).blocks.push(b);
  });

  return (
    <article className="bg-white min-h-screen pt-32 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
          <ArrowLeft size={14} /> {t.blog}
        </Link>
        <h1 className="text-3xl md:text-5xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-12 rtl:leading-snug break-words">{article.h1}</h1>
        {article.image && (
          <div className="relative aspect-video rounded-[2.5rem] overflow-hidden mb-14">
            <Image src={article.image.src} alt={article.image.alt} fill priority sizes="(max-width: 896px) 100vw, 832px" className="object-cover" />
          </div>
        )}
        <div className="space-y-14">
          {groups.map((g, i) => (
            <section key={i}>
              {g.h && <h2 className="text-2xl md:text-3xl font-bold font-outfit text-[#0D1B2A] mb-6 text-balance rtl:leading-snug">{g.h}</h2>}
              <Blocks blocks={g.blocks} card="bg-gray-100" />
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
