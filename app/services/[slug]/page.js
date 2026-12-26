"use client";

import { useParams, notFound } from "next/navigation";
import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Shield, Clock, CheckCircle2, AlertCircle, ArrowLeft, Phone, Star, Users, Award, ChevronDown } from "lucide-react";
import FadeIn from "../../FadeIn";
import { useState } from "react";

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-2xl border transition-all duration-300 ${open ? 'bg-gray-100 border-gray-200' : 'bg-black/5 border-gray-100 hover:border-gray-200'}`}>
      <button onClick={() => setOpen(!open)} className="w-full px-6 py-5 flex items-center justify-between text-left gap-4">
        <span className={`text-sm font-bold uppercase tracking-wide ${open ? 'text-[#C9A96E]' : 'text-gray-600'}`}>{q}</span>
        <ChevronDown size={16} className={`text-[#C9A96E] shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="px-6 pb-5 text-gray-500 text-sm leading-relaxed">{a}</div>}
    </div>
  );
}

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { t, lang } = useLanguage();

  const serviceKey = slug.replace(/-/g, '_');
  const serviceData = t.services?.list?.[serviceKey];
  const sl = t.serviceLabels || {};

  if (!serviceData) return notFound();

  // Asset selection logic
  const getHeroAsset = () => {
    if (slug === 'hollywood-smile') return { type: 'image', src: '/hollywood_smile.png' };
    if (slug === 'zirconia-crowns') return { type: 'image', src: '/Screenshot8.png' };
    if (slug === 'porcelain-veneers') return { type: 'image', src: '/Screenshot1.png' };
    return { type: 'video', src: '/video section.mp4' };
  };

  const asset = getHeroAsset();

  const trustBadges = [
    { icon: Star, label: ({ en: "98% Success Rate", ru: "Успех 98%", de: "98% Success Rate", ar: "98% Success Rate", es: "98% de Éxito" }[lang] || "98% Success Rate")},
    { icon: Users, label: ({ en: "5,000+ Patients", ru: "5,000+ Пациентов", de: "5,000+ Patients", ar: "5,000+ Patients", es: "5,000+ Pacientes" }[lang] || "5,000+ Patients") },
    { icon: Award, label: ({ en: "ISO Certified Clinic", ru: "Сертифицированная Клиника", de: "ISO Certified Clinic", ar: "ISO Certified Clinic", es: "Clínica Certificada ISO" }[lang] || "ISO Certified Clinic")},
    { icon: Shield, label: ({ en: "5-Year Guarantee", ru: "5 Лет Гарантии", de: "5-Year Guarantee", ar: "5-Year Guarantee", es: "5 Años de Garantía" }[lang] || "5-Year Guarantee")},
  ];

  const faqs = serviceData.faqs || [
    { q: ({ en: "How do I book?", ru: "Как записаться?", de: "How do I book?", ar: "How do I book?", es: "¿Cómo reservo?" }[lang] || "How do I book?"), a: ({ en: "Use our online form or WhatsApp. A coordinator responds within 24h.", ru: "Используйте форму или WhatsApp. Координатор ответит в течение 24ч.", de: "Use our online form or WhatsApp. A coordinator responds within 24h.", ar: "Use our online form or WhatsApp. A coordinator responds within 24h.", es: "Use nuestro formulario o WhatsApp. Respondemos en 24h." }[lang] || "Use our online form or WhatsApp. A coordinator responds within 24h.")},
    { q: ({ en: "Is a remote consultation available?", ru: "Есть ли онлайн консультация?", de: "Is a remote consultation available?", ar: "Is a remote consultation available?", es: "¿Hay consulta remota?" }[lang] || "Is a remote consultation available?"), a: ({ en: "Yes. Upload photos or X-rays for a preliminary review.", ru: "Да. Загрузите фото или рентген для оценки.", de: "Yes. Upload photos or X-rays for a preliminary review.", ar: "Yes. Upload photos or X-rays for a preliminary review.", es: "Sí. Suba fotos o rayos X para revisión preliminar." }[lang] || "Yes. Upload photos or X-rays for a preliminary review.")},
    { q: ({ en: "What languages are supported?", ru: "Какие языки вы поддерживаете?", de: "What languages are supported?", ar: "What languages are supported?", es: "¿Qué idiomas soportan?" }[lang] || "What languages are supported?"), a: ({ en: "English, Russian, and Spanish — with full translation support.", ru: "Английский, русский и испанский — с полной поддержкой.", de: "English, Russian, and Spanish — with full translation support.", ar: "English, Russian, and Spanish — with full translation support.", es: "Inglés, ruso y español — con soporte completo." }[lang] || "English, Russian, and Spanish — with full translation support.") },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Dynamic Hero */}
      <section className="relative h-[70vh] min-h-[550px] flex items-end justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-white">
          {asset.type === 'video' ? (
            <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-40">
              <source src={asset.src} type="video/mp4" />
            </video>
          ) : (
            <Image
              src={asset.src}
              alt={serviceData.title}
              fill
              className="object-cover opacity-40"
              unoptimized
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
          <div className="absolute inset-0 bg-[#C9A96E]/5 blur-[100px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 w-full">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <Link href="/services" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] hover:text-[#0D1B2A] transition-colors">
              <ArrowLeft size={14} /> {t.nav?.services || "Services"}
            </Link>
          </motion.div>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">
            {sl.clinical || "Clinical Service"}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-6 max-w-4xl uppercase"
          >
            {serviceData.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl leading-relaxed"
          >
            {serviceData.description}
          </motion.p>
        </div>
      </section>

      {/* Trust Badges */}
      <div className="border-y border-gray-100 bg-gray-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center shrink-0">
                   <Icon className="text-[#C9A96E]" size={16} />
                </div>
                <span className="text-[#0D1B2A] text-[9px] font-black uppercase tracking-widest leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

            {/* Left: Main */}
            <div className="lg:col-span-2 space-y-16">

              {/* Indications */}
              <FadeIn>
                <div className="bg-gray-100 rounded-[2.5rem] p-10 border border-gray-100">
                  <h2 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-8 uppercase tracking-tight flex items-center gap-4">
                    <span className="w-10 h-10 rounded-xl bg-[#C9A96E]/10 flex items-center justify-center">
                      <CheckCircle2 className="text-[#C9A96E]" size={20} />
                    </span>
                    {sl.who || "Who Is This For?"}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {serviceData.indications?.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl bg-black/5 border border-gray-100 hover:border-[#C9A96E]/20 transition-all">
                        <div className="w-2 h-2 rounded-full bg-[#C9A96E] shrink-0" />
                        <p className="text-gray-600 text-sm font-medium">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Treatment Steps */}
              <FadeIn>
                <div className="space-y-10">
                  <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] uppercase tracking-tighter uppercase">{sl.journey || "Treatment Journey"}</h2>
                  <div className="relative space-y-0">
                    {serviceData.steps?.map((step, idx) => (
                      <div key={idx} className="relative pl-14 pb-10 border-l-2 border-gray-200 last:pb-0 last:border-0">
                        <div className="absolute top-0 left-[-1.15rem] w-9 h-9 rounded-full bg-[#C9A96E] flex items-center justify-center shadow-lg shadow-[#C9A96E]/30 z-10">
                          <span className="text-[#0D1B2A] font-black text-xs">{idx + 1}</span>
                        </div>
                        <div className="bg-gray-100 rounded-2xl p-6 border border-gray-100 hover:border-gray-200 transition-all">
                          <h3 className="text-lg font-bold text-[#0D1B2A] mb-2 uppercase tracking-tight">{step.title}</h3>
                          <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Risks */}
              {serviceData.risks?.length > 0 && (
                <FadeIn>
                  <div className="bg-[#C9A96E]/5 border border-[#C9A96E]/20 rounded-[2.5rem] p-10">
                    <h2 className="text-2xl font-black font-outfit text-[#C9A96E] mb-6 uppercase tracking-tight flex items-center gap-4">
                      <AlertCircle size={24} /> {sl.considerations || "Clinical Considerations"}
                    </h2>
                    <ul className="space-y-3">
                      {serviceData.risks.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-600 text-sm">
                          <span className="text-[#C9A96E] font-bold mt-0.5">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
              )}

              {/* FAQ */}
              <FadeIn>
                <div className="space-y-6">
                  <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] uppercase tracking-tighter uppercase">{sl.questions || "Common Questions"}</h2>
                  <div className="space-y-3">
                    {faqs.map((item, idx) => (
                      <FAQItem key={idx} q={item.q} a={item.a} />
                    ))}
                  </div>
                </div>
              </FadeIn>

            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-6">
                <div className="bg-gradient-to-br from-[#C9A96E] to-[#d4b97f] rounded-[2rem] p-8 shadow-2xl shadow-[#C9A96E]/20">
                  <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4 tracking-tight uppercase">{sl.ready || "Ready to Start?"}</h3>
                  <p className="text-[#0D1B2A]/85 text-sm mb-8 leading-relaxed">
                    {({ en: "Get a no-obligation preliminary assessment from our clinical team within 24 hours.", ru: "Получите предварительную оценку от нашей команды в течение 24 часов.", de: "Get a no-obligation preliminary assessment from our clinical team within 24 hours.", ar: "Get a no-obligation preliminary assessment from our clinical team within 24 hours.", es: "Obtenga una evaluación preliminar sin compromiso en 24 horas." }[lang] || "Get a no-obligation preliminary assessment from our clinical team within 24 hours.")}
                  </p>
                  <div className="space-y-3">
                    <Link href="/consultation" className="block w-full py-4 bg-white text-[#0D1B2A] text-center rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all">
                      {t.nav?.book || "Book Assessment"}
                    </Link>
                    <Link href="/upload-photos-or-xray" className="block w-full py-4 bg-white/20 text-[#0D1B2A] text-center rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-[#C9A96E] transition-all">
                      {t.nav?.upload || "Upload Files"}
                    </Link>
                  </div>
                </div>

                <div className="bg-gray-100 rounded-[2rem] p-8 border border-gray-100">
                  <h4 className="text-[#0D1B2A] font-black text-[10px] uppercase tracking-[0.2em] mb-6">{sl.support || "Direct Support"}</h4>
                  <div className="space-y-5">
                    <a href="https://wa.me/905498728012" className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center text-[#C9A96E] group-hover:bg-[#C9A96E] group-hover:text-[#0D1B2A] transition-all">
                        <Phone size={18} />
                      </div>
                      <div>
                        <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest block">Phone / WhatsApp</span>
                        <span className="text-gray-600 text-sm font-bold">+90 549 872 80 12</span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-[#0F2035] to-white border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-6 uppercase">
            {sl.startBanner || "Start your journey with a free assessment"}
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/consultation" className="px-10 py-5 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-[#C9A96E]/25 hover:scale-105 transition-all">
              {t.nav?.book || "Book Assessment"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
