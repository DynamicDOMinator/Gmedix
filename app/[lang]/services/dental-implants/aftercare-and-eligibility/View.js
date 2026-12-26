"use client";

import { useLanguage } from "../../../../LanguageContext";
import { motion } from "framer-motion";
import Link from "../../../../LocaleLink";
import { CheckList, PageTitle } from "../../../../Sections";
import { ArrowLeft, Heart, CheckCircle2, AlertCircle } from "lucide-react";
import FadeIn from "../../../../FadeIn";

export default function ImplantEligibilityPage({ c: e }) {
  const { t } = useLanguage();

  return (
    <div className="bg-white min-h-screen pb-32 pt-20">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#C9A96E]/5 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Link href="/services/dental-implants" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
            <ArrowLeft size={14} /> {t.backImplants}
          </Link>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {e.name}
          </motion.span>
          <PageTitle text={e.h1} />
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {e.lead}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <FadeIn direction="left">
            <div className="space-y-12">
              <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] tracking-tight">{e.candidate.title}</h2>
              <p className="text-[#0D1B2A] text-lg leading-relaxed font-bold">
                {e.candidate.text}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {e.candidate.items.map(item => (
                  <div key={item} className="flex items-center gap-4 p-6 rounded-2xl bg-gray-100 border border-gray-100 hover:border-[#C9A96E]/30 transition-all">
                    <CheckCircle2 className="text-[#C9A96E] shrink-0" size={20} />
                    <span className="text-[#0D1B2A] font-bold text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right">
            <div className="bg-[#C9A96E]/5 border border-[#C9A96E]/20 rounded-[3rem] p-12">
              <h2 className="text-3xl font-black font-outfit text-[#C9A96E] mb-8 tracking-tight flex items-center gap-4">
                <Heart size={32} className="shrink-0" /> {e.aftercare.title}
              </h2>
              <div className="space-y-8">
                <div>
                  <CheckList items={e.aftercare.items} />
                  <p className="mt-6"><Link href="/medical-tourism/patient-journey" className="text-[#0D1B2A] font-bold text-sm underline underline-offset-4 hover:text-[#C9A96E]">{e.aftercare.link}</Link></p>
                </div>
                <div className="p-6 bg-[#0D1B2A] rounded-2xl border border-gray-800 shadow-xl">
                  <div className="flex gap-4 items-center mb-4">
                    <AlertCircle className="text-[#C9A96E]" size={16} />
                    <span className="text-[#C9A96E] font-black text-[10px] uppercase tracking-widest">
                      {t.legal.disclaimer}
                    </span>
                  </div>
                  <p className="text-gray-300 text-xs leading-relaxed italic">
                    {e.aftercare.note}
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 mt-32">
         <div className="bg-gray-100 rounded-[2.5rem] p-12 text-center border border-gray-100 hover:border-[#C9A96E]/20 transition-all">
            <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-6 uppercase tracking-tight">
               {e.cta.title}
            </h3>
            <p className="text-gray-500 mb-8 max-w-xl mx-auto text-sm leading-relaxed">
               {e.cta.text}
            </p>
            <Link href="/upload-photos-or-xray" className="inline-flex px-10 py-5 bg-white text-black rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-[#C9A96E] hover:text-[#0D1B2A] transition-all">
              {t.nav.upload}
            </Link>
         </div>
      </div>
    </div>
  );
}
