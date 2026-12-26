"use client";

import { useLanguage } from "../../../LanguageContext";
import { motion } from "framer-motion";
import Link from "../../../LocaleLink";
import { PageTitle } from "../../../Sections";
import { ArrowLeft, CheckCircle2, Hotel, Car, Globe } from "lucide-react";
import FadeIn from "../../../FadeIn";

const bannerIcons = [Hotel, Car, Globe];

export default function TourismPackagesPage({ c }) {
  const { t } = useLanguage();

  return (
    <div className="bg-white min-h-screen pb-32 pt-20">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#C9A96E]/5 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Link href="/medical-tourism" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
            <ArrowLeft size={14} /> {t.backTourism}
          </Link>
          <PageTitle text={c.h1} />
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {c.lead}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {c.packages.map((pkg, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="bg-gray-100 rounded-[3rem] p-10 border border-gray-100 flex flex-col h-full relative overflow-hidden group hover:border-[#C9A96E]/30 transition-all">
                <h3 className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-4">{pkg.focus}</h3>
                <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-8 tracking-tighter leading-tight">{pkg.title}</h2>
                <div className="space-y-4 mb-10 flex-grow">
                  {pkg.features.map(feat => (
                    <div key={feat} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#C9A96E]/20 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="text-[#C9A96E]" size={12} />
                      </div>
                      <span className="text-gray-500 font-bold text-xs leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
                <Link href="/consultation" className="block w-full py-5 bg-white text-black text-center rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-[#C9A96E] hover:text-[#0D1B2A] transition-all shadow-xl">
                  {c.button}
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
        
        <p className="text-center text-gray-600 text-sm mt-12 max-w-2xl mx-auto leading-relaxed">
          {c.note}
        </p>
      </section>

      {/* Logistics Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="bg-gray-100 border border-gray-100 rounded-[3rem] p-12 flex flex-wrap justify-center gap-16 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
          {c.banner.map((text, idx) => {
            const Icon = bannerIcons[idx];
            return (
              <div key={text} className="flex items-center gap-4">
                <Icon className="text-[#C9A96E]" size={24} />
                <span className="text-[#0D1B2A] font-black text-[10px] uppercase tracking-widest">{text}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
