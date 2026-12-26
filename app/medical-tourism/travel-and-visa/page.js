"use client";

import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import { Plane, Globe, FileText, Shield, ArrowLeft, ArrowRight, Hotel, Car } from "lucide-react";
import Link from "next/link";
import FadeIn from "../../FadeIn";

const icons = [FileText, Plane, Hotel, Car];

export default function TravelAndVisaPage() {
  const { t } = useLanguage();
  const tr = t.medicalTourism?.travel || {};

  return (
    <div className="bg-white min-h-screen pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/medical-tourism" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
          <ArrowLeft size={14} /> {({ en: "Back to Medical Tourism", ru: "Назад к мед. туризму", de: "Zurück zum Medizintourismus", ar: "العودة للسياحة العلاجية", es: "Volver a Turismo Médico" }[t.lang] || "Back to Medical Tourism")}
        </Link>

        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {tr.tag || "Travel & Visa"}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase"
          >
            {(tr.title || "Travel & Visas").split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-[#0D1B2A]/30 italic">{(tr.title || "Visas").split(" ").slice(-1)}</span>
          </motion.h1>
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {tr.subtitle || "Essential information for your journey to Turkey."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {(tr.items || []).map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <FadeIn key={idx} delay={idx * 0.1}>
                 <div className="bg-gray-100 rounded-[3rem] p-12 border border-gray-100 shadow-2xl h-full hover:border-[#C9A96E]/30 transition-all group">
                    <div className="w-16 h-16 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center mb-10 group-hover:bg-[#C9A96E]/20 transition-colors">
                       <Icon className="text-[#C9A96E]" size={32} />
                    </div>
                    <h3 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-6 tracking-tighter uppercase">{item.title}</h3>
                    <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
                 </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn>
           <div className="bg-gradient-to-br from-[#C9A96E] to-[#d4b97f] rounded-[3rem] p-12 text-[#0D1B2A] shadow-2xl shadow-[#C9A96E]/20 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-2xl text-center md:text-left">
                 <h3 className="text-3xl font-black font-outfit mb-4 tracking-tighter uppercase">Official Invitation</h3>
                 <p className="text-[#0D1B2A]/80 text-sm leading-relaxed mb-0">
                    {({ en: "If your nationality requires a clinical invitation letter for visa processing, our coordination team will provide the necessary documentation once your dates are confirmed.", ru: "Если для получения визы вам требуется официальное приглашение от клиники, наша команда предоставит все документы после подтверждения дат.", de: "If your nationality requires a clinical invitation letter for visa processing, our coordination team will provide the necessary documentation once your dates are confirmed.", ar: "If your nationality requires a clinical invitation letter for visa processing, our coordination team will provide the necessary documentation once your dates are confirmed.", es: "Si su nacionalidad requiere una carta de invitación clínica para el trámite de visa, nuestro equipo le proporcionará la documentación necesaria." }[t.lang] || "If your nationality requires a clinical invitation letter for visa processing, our coordination team will provide the necessary documentation once your dates are confirmed.")}
                 </p>
              </div>
              <div className="shrink-0 flex flex-col gap-4 w-full md:w-auto">
                 <Link href="/consultation" className="px-10 py-5 bg-white text-[#0D1B2A] text-center rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-xl">
                    {t.nav.book}
                 </Link>
                 <div className="flex items-center justify-center md:justify-start gap-4 opacity-70">
                    <Shield size={20} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Verified Provider</span>
                 </div>
              </div>
           </div>
        </FadeIn>

       
      </div>
    </div>
  );
}
