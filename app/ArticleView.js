"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "./LocaleLink";
import { Blocks } from "./Sections";
import { useLanguage } from "./LanguageContext";

// Article page, in the card style of the legal pages.
export default function ArticleView({ article, next }) {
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

      {/* Other articles and pages */}
      <aside className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <h2 className="text-2xl md:text-3xl font-bold font-outfit text-[#0D1B2A] mb-10 text-center">{t.readNext}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {next.map((a) => (
            <Link key={a.route} href={a.route} className="group flex flex-col bg-gray-100 rounded-[2.5rem] p-8 border border-gray-100 hover:border-[#C9A96E]/30 transition-all">
              <h3 className="text-xl font-black font-outfit text-[#0D1B2A] mb-4 tracking-tight rtl:leading-snug">{a.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">{a.desc}</p>
              <span className="mt-auto inline-flex items-center gap-2 text-[#C9A96E] text-xs font-black uppercase tracking-widest group-hover:gap-4 transition-all">
                {t.learnMore} <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/blog" className="text-[#0D1B2A] text-xs font-black uppercase tracking-widest hover:text-[#C9A96E] transition-colors">{t.blog}</Link>
        </div>
      </aside>
    </article>
  );
}
