"use client";

import { Shield, ArrowLeft } from "lucide-react";
import Link from "./LocaleLink";
import { Blocks } from "./Sections";
import { useLanguage } from "./LanguageContext";

// One card template for all legal pages.
export default function LegalPage({ c }) {
  const { t } = useLanguage();

  return (
    <div className="bg-white min-h-screen pt-32 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
          <ArrowLeft size={14} /> {t.backHome}
        </Link>

        <div className="bg-gray-100 rounded-[3rem] p-8 md:p-20 border border-gray-100 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center mb-12">
            <Shield className="text-[#C9A96E]" size={32} />
          </div>

          <h1 className="text-3xl md:text-5xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-12 rtl:leading-snug break-words">{c.h1 || c.name}</h1>
          <Blocks blocks={c.lead} small />
        </div>
      </div>
    </div>
  );
}
