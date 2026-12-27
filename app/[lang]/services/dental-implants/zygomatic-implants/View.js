"use client";

import { useLanguage } from "../../../../LanguageContext";
import Link from "../../../../LocaleLink";
import Sections, { PageTitle, References, closing } from "../../../../Sections";
import { ArrowLeft } from "lucide-react";

export default function ZygomaticImplantsPage({ c }) {
  const { t } = useLanguage();
  const end = closing(c.sections.at(-1));

  return (
    <div className="bg-white min-h-screen pb-20">
      <section className="relative min-h-[max(60vh,450px)] pb-10 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-30">
            <source src="/video section.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pt-28">
          <Link href="/services/dental-implants" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
            <ArrowLeft size={14} /> {t.backImplants}
          </Link>
          <PageTitle text={c.h1} />
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed font-medium">{c.lead[0].p}</p>
        </div>
      </section>

      <Sections items={c.sections.slice(0, -1)} />

      <div className="max-w-4xl mx-auto px-4 mt-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-outfit text-[#0D1B2A] mb-6 text-balance rtl:leading-snug">{end.title}</h2>
        <p className="text-gray-500 text-lg leading-relaxed mb-10">{end.text.join(" ")}</p>
        <Link href="/consultation" className="inline-flex px-12 py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
          {end.button}
        </Link>
      </div>
      <References refs={end.refs} />
    </div>
  );
}
