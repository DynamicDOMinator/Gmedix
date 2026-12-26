"use client";

import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, CreditCard, ShieldCheck, PieChart } from "lucide-react";
import FadeIn from "../../FadeIn";

export default function PricingPage() {
  const { t, lang } = useLanguage();
  const pr = t.medicalTourism?.pricing || {};

  const l = t.medicalTourism?.pricing || {};

  return (
    <div className="bg-white min-h-screen pb-32 pt-20">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#C9A96E]/5 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Link href="/medical-tourism" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
            <ArrowLeft size={14} /> {({ en: "Back to Medical Tourism", ru: "Назад к мед. туризму", de: "Zurück zum Medizintourismus", ar: "العودة للسياحة العلاجية", es: "Volver a Turismo Médico" }[lang] || "Back to Medical Tourism")}
          </Link>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {pr.tag || "Pricing & Finance"}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase"
          >
            {(pr.title || "Pricing & Finance").split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-[#0D1B2A]/30 italic">{(pr.title || "Finance").split(" ").slice(-1)}</span>
          </motion.h1>
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {pr.subtitle || "Transparent cost structures and financial planning for your treatment."}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Transparency Card */}
          <FadeIn>
            <div className="bg-gray-100 rounded-[3rem] p-12 border border-gray-100 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-8 text-[#C9A96E]">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-6 uppercase tracking-tight">
                {l.transparency}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                {pr.note || "Treatment costs in Istanbul can be significantly lower than equivalent care in Western Europe, the UK, or North America — without compromising on clinical quality or materials."}
              </p>
            </div>
          </FadeIn>

          {/* Payment Card */}
          <FadeIn delay={0.1}>
            <div className="bg-gray-100 rounded-[3rem] p-12 border border-gray-100 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-8 text-[#C9A96E]">
                <CreditCard size={32} />
              </div>
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-6 uppercase tracking-tight">
                {l.payments}
              </h3>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="text-gray-500 text-sm font-bold flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]"></div> {l.majorCards}</li>
                <li className="text-gray-500 text-sm font-bold flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]"></div> {l.bankTransfers}</li>
                <li className="text-gray-500 text-sm font-bold flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]"></div> {l.currencies}</li>
              </ul>
            </div>
          </FadeIn>

          {/* Insurance Card */}
          <FadeIn delay={0.2}>
            <div className="bg-gray-100 rounded-[3rem] p-12 border border-gray-100 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-8 text-[#C9A96E]">
                <PieChart size={32} />
              </div>
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-6 uppercase tracking-tight">
                {l.insurance}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                {l.insuranceDesc}
              </p>
              <Link href="/consultation" className="inline-flex text-[#C9A96E] font-black text-[10px] uppercase tracking-widest hover:gap-4 transition-all">
                {l.info} →
              </Link>
            </div>
          </FadeIn>

        </div>
      </section>

      {/* CTA */}
      <div className="mt-32 text-center">
        <Link href="/consultation" className="inline-flex px-12 py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
          {t.nav.book}
        </Link>
      </div>
    </div>
  );
}
