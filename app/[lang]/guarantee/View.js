"use client";

import { motion } from "framer-motion";
import Link from "../../LocaleLink";
import Sections, { PageTitle, References, closing } from "../../Sections";
import { useLanguage } from "../../LanguageContext";

export default function GuaranteePage({ c }) {
  const { t } = useLanguage();
  const { refs } = closing(c.sections.at(-1));

  return (
    <div className="bg-white min-h-screen pt-20">
      {/* Page Header */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#C9A96E]/5 blur-[120px] rounded-full"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block">
              {c.name}
            </span>
            <PageTitle text={c.h1} className="mb-10" />
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
              {c.lead[0].p}
            </p>
          </motion.div>
        </div>
      </section>

      <Sections
        items={c.sections.map((s) => ({ ...s, blocks: s.blocks.filter((b) => !refs.includes(b.p)) }))}
        start="gray"
        href="/contact"
      />
      <References refs={refs} />

      {/* CTA */}
      <section className="py-32 bg-[#C9A96E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-black font-outfit mb-8 tracking-tighter text-balance">{t.cta.title}</h2>
          <Link href="/consultation" className="inline-flex px-12 py-6 bg-white text-[#0D1B2A] rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
            {t.nav.book}
          </Link>
        </div>
      </section>
    </div>
  );
}
