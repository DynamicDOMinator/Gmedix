"use client";

import Link from "../LocaleLink";
import { useLanguage } from "../LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="bg-white min-h-screen flex flex-col items-center justify-center text-center px-4 pt-24">
      <h1 className="text-4xl md:text-6xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8">{t.notFound.title}</h1>
      <p className="text-gray-500 text-lg mb-10">{t.notFound.text}</p>
      <Link href="/" className="inline-flex px-12 py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
        {t.backHome}
      </Link>
    </div>
  );
}
