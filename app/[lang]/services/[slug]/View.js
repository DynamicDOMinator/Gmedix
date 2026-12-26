"use client";

import { useLanguage } from "../../../LanguageContext";
import { motion } from "framer-motion";
import Link from "../../../LocaleLink";
import { PageTitle, Rich } from "../../../Sections";
import { Shield, CheckCircle2, AlertCircle, ArrowLeft, Phone, Star, Users, Award, ChevronDown } from "lucide-react";
import FadeIn from "../../../FadeIn";
import { useState } from "react";

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-2xl border transition-all duration-300 ${open ? 'bg-gray-100 border-gray-200' : 'bg-black/5 border-gray-100 hover:border-gray-200'}`}>
      <button onClick={() => setOpen(!open)} className="w-full px-6 py-5 flex items-center justify-between text-start gap-4">
        <span className={`text-sm font-bold ${open ? 'text-[#C9A96E]' : 'text-gray-600'}`}>{q}</span>
        <ChevronDown size={16} className={`text-[#C9A96E] shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`px-6 pb-5 text-gray-500 text-sm leading-relaxed ${open ? "" : "hidden"}`}><Rich text={a} /></div>
    </div>
  );
}

const badgeIcons = [Star, Users, Award, Shield];

export default function ServiceDetailPage({ c }) {
  const { t } = useLanguage();
  const sl = t.service;

  return (
    <div className="bg-white min-h-screen">
      {/* Dynamic Hero */}
      <section className="relative min-h-[max(70vh,550px)] pt-32 flex items-end justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-white">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-40">
            <source src="/video section.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
          <div className="absolute inset-0 bg-[#C9A96E]/5 blur-[100px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 w-full">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <Link href="/services" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] hover:text-[#0D1B2A] transition-colors">
              <ArrowLeft size={14} /> {t.nav.services}
            </Link>
          </motion.div>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">
            {c.name}
          </motion.span>
          <PageTitle text={c.h1} className="mb-6 !mx-0" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl leading-relaxed"
          >
            {c.lead}
          </motion.p>
        </div>
      </section>

      {/* Trust Badges */}
      <div className="border-y border-gray-100 bg-gray-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {t.facts.slice(0, 4).map(({ value, label }, i) => {
              const Icon = badgeIcons[i];
              return (
              <div key={label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center shrink-0">
                   <Icon className="text-[#C9A96E]" size={16} />
                </div>
                <span className="text-[#0D1B2A] text-[9px] font-black uppercase tracking-widest leading-tight">{value} · {label}</span>
              </div>
              );
            })}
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
                  <h2 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-8 tracking-tight flex items-center gap-4">
                    <span className="w-10 h-10 rounded-xl bg-[#C9A96E]/10 flex items-center justify-center">
                      <CheckCircle2 className="text-[#C9A96E]" size={20} />
                    </span>
                    {c.whoTitle || sl.who}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {c.who.map((item, idx) => (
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
                  <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] tracking-tighter">{c.stepsTitle || sl.steps}</h2>
                  <div className="relative space-y-0">
                    {c.steps.map((step, idx) => (
                      <div key={idx} className="relative ps-14 pb-10 border-s-2 border-gray-200 last:pb-0 last:border-transparent">
                        <div className="absolute top-0 start-[-1.15rem] w-9 h-9 rounded-full bg-[#C9A96E] flex items-center justify-center shadow-lg shadow-[#C9A96E]/30 z-10">
                          <span className="text-[#0D1B2A] font-black text-xs">{idx + 1}</span>
                        </div>
                        <div className="bg-gray-100 rounded-2xl p-6 border border-gray-100 hover:border-gray-200 transition-all">
                          <h3 className="text-lg font-bold text-[#0D1B2A] mb-2 tracking-tight">{step.title}</h3>
                          <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Risks */}
              {c.notes?.length > 0 && (
                <FadeIn>
                  <div className="bg-[#C9A96E]/5 border border-[#C9A96E]/20 rounded-[2.5rem] p-10">
                    <h2 className="text-2xl font-black font-outfit text-[#C9A96E] mb-6 tracking-tight flex items-center gap-4">
                      <AlertCircle size={24} /> {sl.considerations}
                    </h2>
                    <ul className="space-y-3">
                      {c.notes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-600 text-sm">
                          <span className="text-[#C9A96E] font-bold mt-0.5">•</span> <span><Rich text={item} /></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
              )}

              {/* FAQ */}
              <FadeIn>
                <div className="space-y-6">
                  <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] tracking-tighter">{sl.questions}</h2>
                  <div className="space-y-3">
                    {c.faq.map((item, idx) => (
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
                  <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4 tracking-tight uppercase">{sl.ready}</h3>
                  <p className="text-[#0D1B2A]/85 text-sm mb-8 leading-relaxed">
                    {sl.readyText}
                  </p>
                  <div className="space-y-3">
                    <Link href="/consultation" className="block w-full py-4 bg-white text-[#0D1B2A] text-center rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all">
                      {t.nav.book}
                    </Link>
                    <Link href="/upload-photos-or-xray" className="block w-full py-4 bg-white/20 text-[#0D1B2A] text-center rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-[#C9A96E] transition-all">
                      {t.nav.upload}
                    </Link>
                  </div>
                </div>

                <div className="bg-gray-100 rounded-[2rem] p-8 border border-gray-100">
                  <h4 className="text-[#0D1B2A] font-black text-[10px] uppercase tracking-[0.2em] mb-6">{sl.support}</h4>
                  <div className="space-y-5">
                    <a href={t.phone.whatsapp} className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center text-[#C9A96E] group-hover:bg-[#C9A96E] group-hover:text-[#0D1B2A] transition-all">
                        <Phone size={18} />
                      </div>
                      <div>
                        <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest block">WhatsApp</span>
                        <span className="text-gray-600 text-sm font-bold" dir="ltr">{t.phone.display}</span>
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
      <section className="py-20 bg-gradient-to-r from-[#0F2035] to-[#3A4A63] border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-black font-outfit text-white tracking-tighter mb-6 uppercase">
            {sl.banner}
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/consultation" className="px-10 py-5 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-[#C9A96E]/25 hover:scale-105 transition-all">
              {t.nav.book}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
