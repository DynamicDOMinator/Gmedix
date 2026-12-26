"use client";

import { useLanguage } from "../../../LanguageContext";
import { motion } from "framer-motion";
import Link from "../../../LocaleLink";
import Sections, { PageTitle, References, closing, find, paragraphs, Rich, splitItem } from "../../../Sections";
import { Award, CheckCircle2, ArrowRight } from "lucide-react";
import FadeIn from "../../../FadeIn";

export default function DentalImplantsPage({ c }) {
  const { t } = useLanguage();
  const [what, benefits, parts, ...others] = c.sections;
  const end = closing(others.at(-1));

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
            {c.name}
          </motion.span>
          <PageTitle text={c.h1} />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-12"
          >
            {c.lead[0].p}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link href="/consultation" className="px-10 py-5 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-2xl shadow-[#C9A96E]/30">
              {t.nav.book}
            </Link>
            <Link href="#solutions" className="px-10 py-5 bg-black/5 backdrop-blur-md border border-gray-200 text-[#0D1B2A] rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all">
              {parts.h}
            </Link>
          </motion.div>
        </div>
      </section>

      <Sections items={[what]} />

      {/* Why Implants? */}
      <section className="py-32 bg-gray-100 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <FadeIn direction="left">
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl font-black font-outfit text-[#0D1B2A] tracking-tighter text-balance rtl:leading-snug">{benefits.h}</h2>
                <div className="space-y-6">
                  {find(benefits, "ul").map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#C9A96E]/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="text-[#C9A96E]" size={14} />
                      </div>
                      <span className="text-gray-600 leading-relaxed"><Rich text={benefit} /></span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn direction="right">
              <div className="relative rounded-[3rem] overflow-hidden aspect-[4/3] shadow-3xl group">
                <img src="/dental_implants.png" alt={what.h} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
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
            <h2 className="text-4xl md:text-6xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-6 text-balance rtl:leading-snug">
              {parts.h}
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              {paragraphs(parts).join(" ")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {find(parts, "ul").map(splitItem).map((sol, idx) => (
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
                <p className="text-gray-500 text-sm leading-relaxed flex-grow">
                  {sol.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Sections items={others.slice(0, -1)} start="gray" />

      {/* Sub-Pillar Links */}
      <section className="py-32 bg-gray-100 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/services/dental-implants/all-on-4-all-on-6" className="group p-10 bg-white rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all">
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4">{t.implants.subs[0].title}</h3>
              <p className="text-gray-500 text-sm mb-8">{t.implants.subs[0].text}</p>
              <div className="text-[#C9A96E] font-black text-[10px] uppercase tracking-widest">{t.learnMore} <ArrowRight size={14} className="inline" /></div>
            </Link>
            <Link href="/services/dental-implants/types-and-materials" className="group p-10 bg-white rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all">
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4">{t.implants.subs[1].title}</h3>
              <p className="text-gray-500 text-sm mb-8">{t.implants.subs[1].text}</p>
              <div className="text-[#C9A96E] font-black text-[10px] uppercase tracking-widest">{t.learnMore} <ArrowRight size={14} className="inline" /></div>
            </Link>
            <Link href="/services/dental-implants/aftercare-and-eligibility" className="group p-10 bg-white rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all">
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4">{t.implants.subs[2].title}</h3>
              <p className="text-gray-500 text-sm mb-8">{t.implants.subs[2].text}</p>
              <div className="text-[#C9A96E] font-black text-[10px] uppercase tracking-widest">{t.learnMore} <ArrowRight size={14} className="inline" /></div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-[#C9A96E] to-[#d4b97f] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-[#0D1B2A]">
          <h2 className="text-4xl md:text-6xl font-black font-outfit mb-8 tracking-tighter text-balance rtl:leading-snug">{end.title}</h2>
          <p className="text-[#0D1B2A]/80 text-lg max-w-3xl mx-auto mb-10 leading-relaxed">{end.text.join(" ")}</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/consultation" className="px-12 py-6 bg-white text-[#0D1B2A] rounded-full font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
              {end.button}
            </Link>
            <Link href={t.phone.whatsapp} className="px-12 py-6 bg-white text-[#C9A96E] rounded-full font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
              WhatsApp
            </Link>
          </div>
        </div>
      </section>

      <References refs={end.refs} />
    </div>
  );
}
