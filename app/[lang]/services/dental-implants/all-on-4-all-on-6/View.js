"use client";

import { useLanguage } from "../../../../LanguageContext";
import { motion } from "framer-motion";
import Link from "../../../../LocaleLink";
import Sections, { Blocks, PageTitle, References, Rich, closing, find, splitItem } from "../../../../Sections";
import { ArrowLeft, Shield, Clock, Zap } from "lucide-react";
import FadeIn from "../../../../FadeIn";

const factIcons = [Zap, Clock, Shield];

export default function AllOn4Page({ c }) {
  const { t } = useLanguage();
  const [what, benefits, ...others] = c.sections;
  const end = closing(others.at(-1));

  return (
    <div className="bg-white min-h-screen pb-32">
      <section className="relative min-h-[max(65vh,500px)] pb-10 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-40">
            <source src="/video section.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pt-28">
          <Link href="/services/dental-implants" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
            <ArrowLeft size={14} /> {t.backImplants}
          </Link>
          <PageTitle text={c.h1} />
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed font-medium">
            {c.lead[0].p}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-20">
            
            <FadeIn>
              <div className="bg-gray-100 rounded-[3rem] p-12 border border-gray-100 relative overflow-hidden group hover:border-[#C9A96E]/30 transition-all">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                  <Shield size={200} className="text-[#0D1B2A]" />
                </div>
                <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-8 tracking-tight">{what.h}</h2>
                <Blocks blocks={what.blocks} />
              </div>
            </FadeIn>

            <FadeIn>
              <div className="space-y-12">
                <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] tracking-tighter">{benefits.h}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {find(benefits, "ul").map(splitItem).map((step, idx) => (
                    <div key={idx} className="p-8 rounded-[2rem] bg-black/5 border border-gray-100 flex flex-col h-full hover:border-[#C9A96E]/20 transition-all">
                      <div className="w-10 h-10 rounded-full bg-[#C9A96E] flex items-center justify-center text-[#0D1B2A] font-black text-xs mb-6">
                        {idx + 1}
                      </div>
                      <h3 className="text-xl font-bold text-[#0D1B2A] mb-4 tracking-tight">{step.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed"><Rich text={step.desc} /></p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-8">
              <div className="bg-gradient-to-br from-[#C9A96E] to-[#d4b97f] rounded-[2.5rem] p-10 text-[#0D1B2A] shadow-2xl shadow-[#C9A96E]/20">
                <h3 className="text-2xl font-black font-outfit mb-6 tracking-tight ">{end.title}</h3>
                <p className="text-[#0D1B2A]/90 text-sm mb-8 leading-relaxed font-medium">
                  {end.text.join(" ")}
                </p>
                <Link href="/consultation" className="block w-full py-5 bg-white text-[#0D1B2A] text-center rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all">
                  {end.button}
                </Link>
              </div>

              <div className="bg-gray-100 rounded-[2.5rem] p-10 border border-gray-100">
                <h4 className="text-[#0D1B2A] font-black text-[10px] uppercase tracking-[0.3em] mb-8 opacity-50">{t.implants.factsTitle}</h4>
                <div className="space-y-6">
                   {t.implants.facts.map((text, idx) => {
                     const Icon = factIcons[idx];
                     return (
                       <div key={idx} className="flex items-center gap-4">
                         <Icon className="text-[#C9A96E] shrink-0" size={18} />
                         <span className="text-gray-600 text-sm font-bold">{text}</span>
                       </div>
                     );
                   })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-24">
        <Sections items={others.slice(0, -1)} start="gray" />
      </div>

      <References refs={end.refs} />
    </div>
  );
}
