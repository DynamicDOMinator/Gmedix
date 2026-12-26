"use client";

import { useLanguage } from "../../../LanguageContext";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, ArrowLeft, Shield, Clock, Zap } from "lucide-react";
import FadeIn from "../../../FadeIn";

export default function AllOn4Page() {
  const { t, lang } = useLanguage();

  const protocolData = {
    en: {
      title: "All-on-4 / All-on-6",
      subtitle: "Revolutionary full-arch rehabilitation protocols designed for patients with significant tooth loss.",
      theProtocol: "The Protocol",
      p1: "The All-on-4 technique utilizes four strategically placed implants to support a full fixed bridge. This protocol often eliminates the need for expensive bone grafting.",
      p2: "For patients with larger jaw structures, the All-on-6 variation provides additional stability by distributing the load across six implant points.",
      phases: "Treatment Phases",
      steps: [
        { title: "Digital Planning", desc: "3D CBCT scanning and virtual surgical placement for millimeter precision." },
        { title: "Surgical Placement", desc: "Placement of 4 or 6 implants under local anesthesia." },
        { title: "Temporary Bridge", desc: "A fixed provisional bridge is attached, restoring function immediately." },
        { title: "Final Restoration", desc: "After healing, the final high-strength zirconia bridge is fitted." }
      ],
      sidebarTitle: "Fixed Teeth in Days",
      sidebarDesc: "Don't settle for removable dentures. Get a permanent, natural-feeling smile.",
      cta: "Get a Quote",
      facts: [
        { icon: Zap, text: "Success Rate: 98.2%" },
        { icon: Clock, text: "Surgery: 2-4 hours" },
        { icon: Shield, text: "Lifetime Warranty on Posts" }
      ]
    },
    ru: {
      title: "All-on-4 / All-on-6",
      subtitle: "Революционные протоколы полной реабилитации для пациентов со значительной потерей зубов.",
      theProtocol: "Протокол",
      p1: "Техника All-on-4 использует четыре стратегически установленных импланта для поддержки несъемного моста. Это часто позволяет избежать дорогостоящей костной пластики.",
      p2: "Для пациентов с большим размером челюсти вариант All-on-6 обеспечивает дополнительную стабильность за счет распределения нагрузки на шесть точек.",
      phases: "Этапы Лечения",
      steps: [
        { title: "Цифровой План", desc: "КТ диагностика и виртуальное планирование с точностью до миллиметра." },
        { title: "Операция", desc: "Установка 4 или 6 имплантов под качественной анестезией." },
        { title: "Временный Мост", desc: "Установка временного несъемного моста для немедленного восстановления функции." },
        { title: "Финальный Мост", desc: "После заживления устанавливается финальный мост из диоксида циркония." }
      ],
      sidebarTitle: "Зубы за несколько дней",
      sidebarDesc: "Забудьте о съемных протезах. Получите постоянную, естественную улыбку.",
      cta: "Узнать стоимость",
      facts: [
        { icon: Zap, text: "Успех: 98.2%" },
        { icon: Clock, text: "Операция: 2-4 часа" },
        { icon: Shield, text: "Пожизненная гарантия на импланты" }
      ]
    },
    es: {
      title: "All-on-4 / All-on-6",
      subtitle: "Protocolos revolucionarios de rehabilitación de arco completo diseñados para pacientes con pérdida dental significativa.",
      theProtocol: "El Protocolo",
      p1: "La técnica All-on-4 utiliza cuatro implantes colocados estratégicamente para soportar un puente fijo completo. Este protocolo a menudo elimina la necesidad de injertos óseos costosos.",
      p2: "Para pacientes con estructuras de mandíbula más grandes, la variante All-on-6 proporciona estabilidad adicional al distribuir la carga en seis puntos.",
      phases: "Fases del Tratamiento",
      steps: [
        { title: "Planificación Digital", desc: "Escaneo 3D y colocación quirúrgica virtual para una precisión milimétrica." },
        { title: "Colocación Quirúrgica", desc: "Colocación de 4 o 6 implantes bajo anestesia local." },
        { title: "Puente Temporal", desc: "Se coloca un puente provisional fijo, restaurando la función de inmediato." },
        { title: "Restauración Final", desc: "Tras la cicatrización, se coloca el puente final de zirconio de alta resistencia." }
      ],
      sidebarTitle: "Dientes Fijos en Días",
      sidebarDesc: "No se conforme con dentaduras removibles. Obtenga una sonrisa permanente y natural.",
      cta: "Obtener Presupuesto",
      facts: [
        { icon: Zap, text: "Tasa de Éxito: 98.2%" },
        { icon: Clock, text: "Cirugía: 2-4 horas" },
        { icon: Shield, text: "Garantía de por vida en postes" }
      ]
    }
  };

  const d = protocolData[lang] || protocolData.en;

  return (
    <div className="bg-white min-h-screen pb-32">
      <section className="relative h-[65vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-40">
            <source src="/video section.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pt-20">
          <Link href="/services/dental-implants" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
            <ArrowLeft size={14} /> {({ en: "Back to Implants", ru: "Назад к имплантам", de: "Back to Implants", ar: "Back to Implants", es: "Volver a Implantes" }[lang] || "Back to Implants")}
          </Link>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase"
          >
            {d.title}
          </motion.h1>
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed font-medium">
            {d.subtitle}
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
                <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-8 uppercase tracking-tight">{d.theProtocol}</h2>
                <div className="space-y-6 text-gray-500 leading-relaxed text-lg font-medium">
                  <p>{d.p1}</p>
                  <p>{d.p2}</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="space-y-12">
                <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] uppercase tracking-tighter">{d.phases}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {d.steps.map((step, idx) => (
                    <div key={idx} className="p-8 rounded-[2rem] bg-black/5 border border-gray-100 flex flex-col h-full hover:border-[#C9A96E]/20 transition-all">
                      <div className="w-10 h-10 rounded-full bg-[#C9A96E] flex items-center justify-center text-[#0D1B2A] font-black text-xs mb-6">
                        {idx + 1}
                      </div>
                      <h4 className="text-xl font-bold text-[#0D1B2A] mb-4 uppercase tracking-tight">{step.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-8">
              <div className="bg-gradient-to-br from-[#C9A96E] to-[#d4b97f] rounded-[2.5rem] p-10 text-[#0D1B2A] shadow-2xl shadow-[#C9A96E]/20">
                <h3 className="text-2xl font-black font-outfit mb-6 tracking-tight uppercase">{d.sidebarTitle}</h3>
                <p className="text-[#0D1B2A]/90 text-sm mb-8 leading-relaxed font-medium">
                  {d.sidebarDesc}
                </p>
                <Link href="/consultation" className="block w-full py-5 bg-white text-[#0D1B2A] text-center rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all">
                  {d.cta}
                </Link>
              </div>

              <div className="bg-gray-100 rounded-[2.5rem] p-10 border border-gray-100">
                <h4 className="text-[#0D1B2A] font-black text-[10px] uppercase tracking-[0.3em] mb-8 opacity-50">{({ en: "Quick Facts", ru: "Факты", de: "Quick Facts", ar: "Quick Facts", es: "Datos Rápidos" }[lang] || "Quick Facts")}</h4>
                <div className="space-y-6">
                   {d.facts.map((fact, idx) => (
                     <div key={idx} className="flex items-center gap-4">
                       <fact.icon className="text-[#C9A96E]" size={18} />
                       <span className="text-gray-600 text-sm font-bold">{fact.text}</span>
                     </div>
                   ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 mt-32 text-center">
        <p className="text-[10px] text-gray-700 uppercase tracking-widest leading-relaxed max-w-4xl mx-auto border-t border-gray-100 pt-12 uppercase">
          {t.legal?.disclaimers?.medical}
        </p>
      </div>
    </div>
  );
}
