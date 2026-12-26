"use client";

import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "../../LocaleLink";
import { PageTitle, SectionTitle, find } from "../../Sections";
import FAQAccordion from "../../FAQAccordion";
import FadeIn from "../../FadeIn";

export default function FAQPage({ c }) {
  const { t } = useLanguage();

  return (
    <div className="bg-white min-h-screen pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
          <ArrowLeft size={14} /> {t.backHome}
        </Link>
        
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {c.name}
          </motion.span>
          <PageTitle text={c.h1} />
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            {c.lead[0].p}
          </p>
        </div>

        <div className="space-y-20">
          {c.sections.map((s, idx) => (
            <FadeIn key={idx}>
              <SectionTitle>{s.h}</SectionTitle>
              <FAQAccordion items={find(s, "faq")} />
            </FadeIn>
          ))}
        </div>

        <div className="mt-24 p-12 bg-gray-100 rounded-[3rem] border border-gray-100 text-center">
           <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4 tracking-tight">{t.faqBox.title}</h3>
           <p className="text-gray-500 mb-8">{t.faqBox.text}</p>
           <div className="flex flex-wrap justify-center gap-6">
              <Link href="/contact" className="px-10 py-5 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-[#C9A96E]/20">
                 {t.nav.contact}
              </Link>
              <a href={t.phone.whatsapp} className="px-10 py-5 bg-black/5 border border-gray-200 text-[#0D1B2A] rounded-2xl font-black uppercase tracking-widest text-[10px]">
                 WhatsApp
              </a>
           </div>
        </div>
      </div>
    </div>
  );
}
