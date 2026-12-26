"use client";

import { useLanguage } from "../../../LanguageContext";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Heart, Shield, CheckCircle2, AlertCircle } from "lucide-react";
import FadeIn from "../../../FadeIn";

export default function ImplantEligibilityPage() {
  const { t } = useLanguage();
  const e = t.pages?.eligibility || {};

  return (
    <div className="bg-white min-h-screen pb-32 pt-20">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#C9A96E]/5 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Link href="/services/dental-implants" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
            <ArrowLeft size={14} /> {({ en: "Back to Implants", ru: "Назад к имплантам", de: "Back to Implants", ar: "Back to Implants", es: "Volver a Implantes" }[t.lang] || "Back to Implants")}
          </Link>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {e.tag || "Care & Eligibility"}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase"
          >
            {(e.title || "Long-Term Clinical Success").split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-[#C9A96E] italic">{(e.title || "Success").split(" ").slice(-1)}</span>
          </motion.h1>
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {e.subtitle || "Your implants can last a lifetime with the right care. Here is everything you need to know about preparing for the procedure and protecting your new smile."}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <FadeIn direction="left">
            <div className="space-y-12">
              <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] uppercase tracking-tight">{e.candidate?.title}</h2>
              <p className="text-[#0D1B2A] text-lg leading-relaxed font-bold">
                {({ en: "What makes a good candidate for dental implants?", ru: "Ключевые клинические факторы успеха:", de: "What makes a good candidate for dental implants?", ar: "What makes a good candidate for dental implants?", es: "Factores clínicos clave para el éxito:" }[t.lang] || "What makes a good candidate for dental implants?")}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(e.candidate?.items || []).map(item => (
                  <div key={item} className="flex items-center gap-4 p-6 rounded-2xl bg-gray-100 border border-gray-100 hover:border-[#C9A96E]/30 transition-all">
                    <CheckCircle2 className="text-[#C9A96E] shrink-0" size={20} />
                    <span className="text-[#0D1B2A] font-bold text-xs uppercase tracking-widest">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right">
            <div className="bg-[#C9A96E]/5 border border-[#C9A96E]/20 rounded-[3rem] p-12">
              <h2 className="text-3xl font-black font-outfit text-[#C9A96E] mb-8 uppercase tracking-tight flex items-center gap-4">
                <Heart size={32} /> {e.aftercare?.title}
              </h2>
              <div className="space-y-8">
                <div>
                  <h4 className="text-[#0D1B2A] font-bold mb-2 uppercase tracking-widest text-[10px] opacity-50">{({ en: "Clinical Guidance", ru: "Клинические советы", de: "Clinical Guidance", ar: "Clinical Guidance", es: "Guía Clínica" }[t.lang] || "Clinical Guidance")}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{e.aftercare?.desc}</p>
                </div>
                <div className="p-6 bg-[#0D1B2A] rounded-2xl border border-gray-800 shadow-xl">
                  <div className="flex gap-4 items-center mb-4">
                    <AlertCircle className="text-[#C9A96E]" size={16} />
                    <span className="text-[#C9A96E] font-black text-[10px] uppercase tracking-widest">
                      {({ en: "Medical Disclaimer", ru: "Дисклеймер", de: "Medical Disclaimer", ar: "Medical Disclaimer", es: "Aviso Médico" }[t.lang] || "Medical Disclaimer")}
                    </span>
                  </div>
                  <p className="text-gray-300 text-xs leading-relaxed italic">
                    {({ en: "A lifelong smile is a partnership. While we use world-class materials and techniques, your daily oral hygiene and lifestyle choices (especially avoiding smoking) are vital to ensure your implants stay strong and healthy forever.", ru: "Успех имплантации сильно зависит от гигиены и образа жизни. Курение значительно повышает риск отторжения.", de: "A lifelong smile is a partnership. While we use world-class materials and techniques, your daily oral hygiene and lifestyle choices (especially avoiding smoking) are vital to ensure your implants stay strong and healthy forever.", ar: "A lifelong smile is a partnership. While we use world-class materials and techniques, your daily oral hygiene and lifestyle choices (especially avoiding smoking) are vital to ensure your implants stay strong and healthy forever.", es: "El éxito del implante depende en gran medida de la higiene y el estilo de vida. Fumar aumenta significativamente el riesgo." }[t.lang] || "A lifelong smile is a partnership. While we use world-class materials and techniques, your daily oral hygiene and lifestyle choices (especially avoiding smoking) are vital to ensure your implants stay strong and healthy forever.")
                    }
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
               {({ en: "Personalized Eligibility Review", ru: "Персональная оценка", de: "Personalized Eligibility Review", ar: "Personalized Eligibility Review", es: "Revisión de Elegibilidad" }[t.lang] || "Personalized Eligibility Review")}
            </h3>
            <p className="text-gray-500 mb-8 max-w-xl mx-auto text-sm leading-relaxed">
               {({ en: "Upload your panoramic X-ray or photos for a preliminary clinical review by our lead implantologist.", ru: "Загрузите панорамный снимок или фото для предварительной оценки нашим главным имплантологом.", de: "Upload your panoramic X-ray or photos for a preliminary clinical review by our lead implantologist.", ar: "Upload your panoramic X-ray or photos for a preliminary clinical review by our lead implantologist.", es: "Suba su radiografía panorámica o fotos para una revisión clínica preliminar por nuestro implantólogo jefe." }[t.lang] || "Upload your panoramic X-ray or photos for a preliminary clinical review by our lead implantologist.")
               }
            </p>
            <Link href="/upload-photos-or-xray" className="inline-flex px-10 py-5 bg-white text-black rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-[#C9A96E] hover:text-[#0D1B2A] transition-all">
              {t.nav.upload}
            </Link>
         </div>
      </div>
    </div>
  );
}
