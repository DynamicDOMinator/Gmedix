"use client";

import { useLanguage } from "../../../LanguageContext";
import { motion } from "framer-motion";
import { Plane, Clock, FileText, ArrowLeft, Hotel, Calendar, ShieldCheck } from "lucide-react";
import Link from "../../../LocaleLink";
import { Blocks, CheckList, PageTitle, References, closing, find } from "../../../Sections";
import FadeIn from "../../../FadeIn";

const icons = [FileText, Clock, Plane, Hotel, Calendar, ShieldCheck];

export default function TravelAndVisaPage({ c }) {
  const { t } = useLanguage();
  const cards = c.sections.slice(0, -1);
  const packing = c.sections.at(-1);
  const end = closing(packing);

  return (
    <div className="bg-white min-h-screen pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/medical-tourism" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
          <ArrowLeft size={14} /> {t.backTourism}
        </Link>

        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {c.name}
          </motion.span>
          <PageTitle text={c.h1} />
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {c.lead[0].p}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {cards.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <FadeIn key={idx} delay={0.1 * (idx % 2)} className="h-full">
                 <div className="bg-gray-100 rounded-[3rem] p-8 md:p-12 border border-gray-100 shadow-2xl h-full hover:border-[#C9A96E]/30 transition-all group">
                    <div className="w-16 h-16 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center mb-10 group-hover:bg-[#C9A96E]/20 transition-colors">
                       <Icon className="text-[#C9A96E]" size={32} />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black font-outfit text-[#0D1B2A] mb-6 tracking-tighter rtl:leading-snug">{item.h}</h2>
                    <Blocks blocks={item.blocks} small href="/contact" />
                 </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn>
           <div className="bg-gradient-to-br from-[#C9A96E] to-[#d4b97f] rounded-[3rem] p-12 text-[#0D1B2A] shadow-2xl shadow-[#C9A96E]/20 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-2xl text-start">
                 <h2 className="text-3xl font-black font-outfit mb-6 tracking-tighter">{packing.h}</h2>
                 <CheckList items={find(packing, "ul")} className="space-y-3 [&_span]:text-[#0D1B2A]/80" />
              </div>
              <div className="shrink-0 flex flex-col gap-4 w-full md:w-auto">
                 <Link href="/consultation" className="px-10 py-5 bg-white text-[#0D1B2A] text-center rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-xl">
                    {end.button}
                 </Link>
              </div>
           </div>
        </FadeIn>

        <References refs={end.refs} />
      </div>
    </div>
  );
}
