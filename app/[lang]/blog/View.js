"use client";

import Image from "next/image";
import Link from "../../LocaleLink";
import FadeIn from "../../FadeIn";
import { PageTitle } from "../../Sections";
import { useLanguage } from "../../LanguageContext";
import { ArrowRight } from "lucide-react";

export default function BlogPage({ c, articles }) {
  const { t } = useLanguage();

  return (
    <div className="bg-white min-h-screen pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <PageTitle text={c.h1} />
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">{c.lead}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((a) => (
            <FadeIn key={a.route} className="h-full">
              <Link href={a.route} className="group flex flex-col h-full bg-gray-100 rounded-[2.5rem] overflow-hidden border border-gray-100 hover:border-[#C9A96E]/30 transition-all">
                {a.image && (
                  <div className="relative aspect-video overflow-hidden">
                    <Image src={a.image.src} alt={a.image.alt} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                )}
                <div className="flex flex-col flex-1 p-8">
                  <h2 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4 tracking-tight">{a.title}</h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8">{a.desc}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-[#C9A96E] text-xs font-black uppercase tracking-widest group-hover:gap-4 transition-all">
                    {t.learnMore} <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
