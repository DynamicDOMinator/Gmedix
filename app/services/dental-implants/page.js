"use client";

import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Shield, Award, CheckCircle2, AlertCircle, Calendar, Play, ArrowRight } from "lucide-react";
import FadeIn from "../../FadeIn";

export default function DentalImplantsPage() {
  const { t, lang } = useLanguage();
  const d = t.services.implants;

  return (
    <div className="bg-white min-h-screen">
      {/* Hero with Video Background */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-50"
          >
            <source src="/video section.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {({ en: "The Gold Standard of Tooth Replacement", ru: "Золотой стандарт восстановления зубов", de: "The Gold Standard of Tooth Replacement", ar: "The Gold Standard of Tooth Replacement", es: "El Estándar de Oro en Reemplazo Dental" }[lang] || "The Gold Standard of Tooth Replacement")}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 leading-[0.9] uppercase"
          >
            {d.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-12"
          >
            {d.overview}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link href="/consultation" className="px-10 py-5 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-2xl shadow-[#C9A96E]/30">
              {({ en: "Start Your Assessment", ru: "Начать оценку", de: "Start Your Assessment", ar: "Start Your Assessment", es: "Iniciar Evaluación" }[lang] || "Start Your Assessment")}
            </Link>
            <Link href="#solutions" className="px-10 py-5 bg-black/5 backdrop-blur-md border border-gray-200 text-[#0D1B2A] rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all">
              {({ en: "View Solutions", ru: "Посмотреть решения", de: "View Solutions", ar: "View Solutions", es: "Ver Soluciones" }[lang] || "View Solutions")}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Implants? */}
      <section className="py-32 bg-gray-100 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <FadeIn direction="left">
              <div className="space-y-8">
                <span className="text-[#C9A96E] text-xs font-black uppercase tracking-[0.3em]">Evidence-Based Benefits</span>
                <h2 className="text-4xl md:text-5xl font-black font-outfit text-[#0D1B2A] tracking-tighter uppercase">
                  Beyond Aesthetics: <br />
                  <span className="text-[#0D1B2A]/40 italic">Structural Integrity</span>
                </h2>
                <div className="space-y-6">
                  {({ 
                    en: [
                      "Prevents jawbone deterioration (atrophy)",
                      "Restores 99% of natural biting force",
                      "Supports adjacent teeth without grinding them",
                      "Permanent solution for full-mouth rehabilitation"
                    ],
                    ru: [
                      "Предотвращает атрофию челюстной кости",
                      "Восстанавливает 99% жевательной силы",
                      "Поддерживает соседние зубы без их обтачивания",
                      "Постоянное решение для полной реабилитации полости рта"
                    ],
                    de: [
                      "Prevents jawbone deterioration (atrophy)",
                      "Restores 99% of natural biting force",
                      "Supports adjacent teeth without grinding them",
                      "Permanent solution for full-mouth rehabilitation"
                    ],
                    ar: [
                      "يمنع تآكل عظم الفك (الضمور)",
                      "يستعيد 99٪ من قوة العض الطبيعية",
                      "يدعم الأسنان المجاورة دون بردها",
                      "حل دائم لإعادة تأهيل الفم بالكامل"
                    ],
                    es: [
                      "Previene el deterioro de la mandíbula (atrofia)",
                      "Restaura el 99% de la fuerza de mordida natural",
                      "Sostiene los dientes adyacentes sin desgastarlos",
                      "Solución permanente para rehabilitación oral completa"
                    ]
                  }[lang] || [
                    "Prevents jawbone deterioration (atrophy)",
                    "Restores 99% of natural biting force",
                    "Supports adjacent teeth without grinding them",
                    "Permanent solution for full-mouth rehabilitation"
                  ]).map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#C9A96E]/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="text-[#C9A96E]" size={14} />
                      </div>
                      <span className="text-gray-600 font-bold">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn direction="right">
              <div className="relative rounded-[3rem] overflow-hidden aspect-[4/3] shadow-3xl group">
                <img src="/dental_implants.png" alt="Clinical Precision" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent opacity-40"></div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Implant Solutions Grid */}
      <section id="solutions" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-6 uppercase">
              Implant <span className="text-[#0D1B2A]/30 italic">Solutions</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              {({ en: "Tailored procedures for every stage of tooth loss.", ru: "Индивидуальные процедуры для любой стадии потери зубов.", de: "Tailored procedures for every stage of tooth loss.", ar: "Tailored procedures for every stage of tooth loss.", es: "Procedimientos personalizados para cada etapa de la pérdida dental." }[lang] || "Tailored procedures for every stage of tooth loss.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {d.solutions.map((sol, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-gray-100 rounded-[2.5rem] border border-gray-100 p-10 hover:border-[#C9A96E]/30 transition-all duration-500 flex flex-col"
              >
                <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-8 group-hover:bg-[#C9A96E]/10 transition-colors">
                   <Award className="text-[#C9A96E]" size={32} />
                </div>
                <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4 uppercase tracking-tight">{sol.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                  {sol.desc}
                </p>
                <Link 
                  href="/consultation"
                  className="inline-flex items-center gap-2 text-[#0D1B2A] text-[10px] font-black uppercase tracking-widest group-hover:text-[#C9A96E] group-hover:gap-4 transition-all"
                >
                  {({ en: "Learn More", ru: "Узнать больше", de: "Mehr erfahren", ar: "اعرف المزيد", es: "Saber Más" }[lang] || "Learn More")} <ArrowRight size={14} className="text-[#C9A96E]" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-Pillar Links */}
      <section className="py-32 bg-gray-100 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/services/dental-implants/all-on-4-all-on-6" className="group p-10 bg-white rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all">
              <h4 className="text-[#0D1B2A] font-black uppercase tracking-widest text-xs mb-4">Case Study</h4>
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4">All-on-4 / All-on-6</h3>
              <p className="text-gray-500 text-sm mb-8">Comprehensive full-arch rehabilitation protocols.</p>
              <div className="text-[#C9A96E] font-black text-[10px] uppercase tracking-widest">Explore →</div>
            </Link>
            <Link href="/services/dental-implants/types-and-materials" className="group p-10 bg-white rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all">
              <h4 className="text-[#0D1B2A] font-black uppercase tracking-widest text-xs mb-4">Science</h4>
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4">Materials & Types</h3>
              <p className="text-gray-500 text-sm mb-8">Titanium vs Zirconia: Choosing the right material.</p>
              <div className="text-[#C9A96E] font-black text-[10px] uppercase tracking-widest">Explore →</div>
            </Link>
            <Link href="/services/dental-implants/aftercare-and-eligibility" className="group p-10 bg-white rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all">
              <h4 className="text-[#0D1B2A] font-black uppercase tracking-widest text-xs mb-4">Patient Care</h4>
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4">Eligibility & Aftercare</h3>
              <p className="text-gray-500 text-sm mb-8">Survival rates and long-term maintenance guides.</p>
              <div className="text-[#C9A96E] font-black text-[10px] uppercase tracking-widest">Explore →</div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-[#C9A96E] to-[#d4b97f] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-[#0D1B2A]">
          <h2 className="text-4xl md:text-6xl font-black font-outfit mb-8 tracking-tighter uppercase">Your clinical success starts with <br /> a conversation.</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/consultation" className="px-12 py-6 bg-white text-[#0D1B2A] rounded-full font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
              {({ en: "Book assessment", ru: "Записаться", de: "Bewertung buchen", ar: "احجز تقييم", es: "Reservar Evaluación" }[lang] || "Book assessment")}
            </Link>
            <Link href="https://wa.me/905498728012" className="px-12 py-6 bg-white text-[#C9A96E] rounded-full font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
              WhatsApp Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
