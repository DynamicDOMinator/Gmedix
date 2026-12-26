"use client";

import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Hotel, Car, Globe } from "lucide-react";
import FadeIn from "../../FadeIn";

export default function TourismPackagesPage() {
  const { t } = useLanguage();
  const pkgData = t.medicalTourism?.packages || {};

  const focusLabels = {
    en: ["Dental Implants", "Porcelain Veneers", "Full Rehabilitation"],
    ru: ["Зубные импланты", "Фарфоровые виниры", "Полная реабилитация"],
    es: ["Implantes Dentales", "Carillas de Porcelana", "Rehabilitación Completa"]
  };

  const currentFocus = focusLabels[t.lang] || focusLabels.en;

  // Map the items from dictionary to the visual structure
  const packages = (pkgData.items || []).map((item, idx) => ({
    title: item.title,
    focus: currentFocus[idx] || "Specialized Care",
    features: item.includes || [],
    tag: idx === 1 ? (({ en: "Most Popular", ru: "Популярно", de: "Am beliebtesten", ar: "الأكثر شعبية", es: "Más Popular" }[t.lang] || "Most Popular")) : ""
  }));

  return (
    <div className="bg-white min-h-screen pb-32 pt-20">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#C9A96E]/5 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Link href="/medical-tourism" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
            <ArrowLeft size={14} /> {({ en: "Back to Medical Tourism", ru: "Назад к мед. туризму", de: "Zurück zum Medizintourismus", ar: "العودة للسياحة العلاجية", es: "Volver a Turismo Médico" }[t.lang] || "Back to Medical Tourism")}
          </Link>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase"
          >
            {(pkgData.title || "Treatment Packages").split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-[#0D1B2A]/30 italic">{(pkgData.title || "Packages").split(" ").slice(-1)}</span>
          </motion.h1>
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {pkgData.subtitle || "All-inclusive bundles designed for a stress-free medical journey."}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="bg-gray-100 rounded-[3rem] p-10 border border-gray-100 flex flex-col h-full relative overflow-hidden group hover:border-[#C9A96E]/30 transition-all">
                {pkg.tag && (
                  <div className="absolute top-10 right-[-3rem] rotate-45 bg-[#C9A96E] text-white px-12 py-1 text-[8px] font-black uppercase tracking-widest shadow-xl">
                    {pkg.tag}
                  </div>
                )}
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
                  {({ en: "Get Package Pricing", ru: "Узнать цену пакета", de: "Paketpreise abrufen", ar: "احصل على أسعار الباقة", es: "Obtener precio del paquete" }[t.lang] || "Get Package Pricing")}
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
        
        {pkgData.disclaimer && (
          <p className="text-center text-gray-600 text-[10px] mt-12 max-w-2xl mx-auto italic">
            * {pkgData.disclaimer}
          </p>
        )}
      </section>

      {/* Logistics Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="bg-gray-100 border border-gray-100 rounded-[3rem] p-12 flex flex-wrap justify-center gap-16 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
          <div className="flex items-center gap-4">
            <Hotel className="text-[#C9A96E]" size={24} />
            <span className="text-[#0D1B2A] font-black text-[10px] uppercase tracking-widest">{({ en: "Premium Hotels", ru: "Отели 5*", de: "Premium-Hotels", ar: "فنادق فاخرة", es: "Hoteles Premium" }[t.lang] || "Premium Hotels")}</span>
          </div>
          <div className="flex items-center gap-4">
            <Car className="text-[#C9A96E]" size={24} />
            <span className="text-[#0D1B2A] font-black text-[10px] uppercase tracking-widest">{({ en: "Private Transfers", ru: "Трансферы", de: "Private Transfers", ar: "تنقلات خاصة", es: "Traslados Privados" }[t.lang] || "Private Transfers")}</span>
          </div>
          <div className="flex items-center gap-4">
            <Globe className="text-[#C9A96E]" size={24} />
            <span className="text-[#0D1B2A] font-black text-[10px] uppercase tracking-widest">{({ en: "24/7 Concierge", ru: "Поддержка 24/7", de: "24/7 Concierge", ar: "دعم على مدار الساعة", es: "Conserje 24/7" }[t.lang] || "24/7 Concierge")}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
