"use client";

import { useLanguage } from "../../../../LanguageContext";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "../../../../LocaleLink";
import { PageTitle, Rich } from "../../../../Sections";
import { ArrowLeft, Award, Shield, CheckCircle2, ExternalLink, Globe, Sparkles } from "lucide-react";
import FadeIn from "../../../../FadeIn";

export default function ImplantMaterialsPage({ c: m }) {
  const { t } = useLanguage();

  return (
    <div className="bg-white min-h-screen pb-32">
      <section className="relative min-h-[max(60vh,450px)] pb-10 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-30">
            <source src="/video section.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pt-28">
          <Link href="/services/dental-implants" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
            <ArrowLeft size={14} /> {t.backImplants}
          </Link>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {m.name}
          </motion.span>
          <PageTitle text={m.h1} />
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed font-medium">
            {m.lead}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        {/* Core Materials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
          {/* Titanium */}
          <FadeIn direction="left">
            <div className="bg-gray-100 rounded-[3rem] p-12 border border-gray-100 h-full hover:border-[#C9A96E]/30 transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-8 group-hover:bg-[#C9A96E]/10 transition-colors">
                 <Shield className="text-[#C9A96E]" size={32} />
              </div>
              <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-6 uppercase tracking-tight">{m.titanium?.title}</h2>
              <p className="text-gray-500 leading-relaxed mb-8 font-medium">
                {m.titanium?.desc}
              </p>
              <ul className="space-y-4">
                {(m.titanium?.features || []).map(item => (
                  <li key={item} className="flex items-center gap-4 text-[#0D1B2A] font-bold text-sm">
                    <CheckCircle2 className="text-[#C9A96E]" size={16} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Zirconia */}
          <FadeIn direction="right">
            <div className="bg-gray-100 rounded-[3rem] p-12 border border-gray-100 h-full hover:border-[#C9A96E]/30 transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-8 group-hover:bg-[#C9A96E]/10 transition-colors">
                 <Award className="text-[#C9A96E]" size={32} />
              </div>
              <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-6 uppercase tracking-tight">{m.zirconia?.title}</h2>
              <p className="text-gray-500 leading-relaxed mb-8 font-medium">
                {m.zirconia?.desc}
              </p>
              <ul className="space-y-4">
                {(m.zirconia?.features || []).map(item => (
                  <li key={item} className="flex items-center gap-4 text-[#0D1B2A] font-bold text-sm">
                    <CheckCircle2 className="text-[#C9A96E]" size={16} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>

        {/* Brands Section */}
        {m.brands && (
          <FadeIn>
            <div className="mb-32">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black font-outfit text-[#0D1B2A] uppercase tracking-tighter mb-4">{m.brands.title}</h2>
                <p className="text-gray-500 max-w-2xl mx-auto font-medium">{m.brands.subtitle}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {m.brands.items.map((brand, idx) => (
                  <div key={idx} className="bg-gray-100 rounded-3xl p-8 border border-gray-100 hover:border-[#C9A96E]/20 transition-all flex flex-col">
                    {brand.image ? (
                      <div className="mb-6">
                        <Image src={brand.image} alt={`${m.brands.alt} ${brand.name}`} width={800} height={540} sizes="(max-width: 768px) 100vw, 560px" className="w-full h-auto rounded-2xl" />
                        <p className="text-[11px] text-gray-400 mt-2">{m.brands.photo}</p>
                      </div>
                    ) : (
                      <div aria-hidden="true" className="mb-6 aspect-[800/540] rounded-2xl bg-white flex items-center justify-center text-3xl font-black font-outfit text-[#0D1B2A]/20">{brand.name}</div>
                    )}
                    <div className="flex justify-between items-start mb-6">
                      <h3 className="text-xl font-black text-[#0D1B2A] uppercase tracking-tight mb-1">{brand.name}</h3>
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 border border-gray-200">
                        <Globe size={12} className="text-gray-500" />
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{brand.origin}</span>
                      </div>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6">{brand.desc}</p>
                    <a href={brand.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 text-[#A98442] text-sm font-semibold hover:text-[#0D1B2A] transition-colors">
                      {m.brands.site} <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
              <p className="mt-10 max-w-3xl mx-auto text-center text-[#0D1B2A] font-medium leading-relaxed">{m.brands.note}</p>
            </div>
          </FadeIn>
        )}

        {/* Brand Highlights (E-Max / Ivoclar) */}
        <FadeIn>
          <div className="bg-gradient-to-br from-[#C9A96E] to-[#d4b97f] rounded-[3rem] p-12 md:p-20 text-[#0D1B2A] relative overflow-hidden shadow-2xl shadow-[#C9A96E]/20">
             <div className="absolute top-0 end-0 p-12 opacity-10 pointer-events-none">
                <Sparkles size={300} />
             </div>
             <div className="relative z-10 max-w-3xl">
                <h3 className="text-4xl md:text-6xl font-black font-outfit mb-8 tracking-tighter leading-tight rtl:leading-snug">
                  {m.crowns.title}
                </h3>
                <p className="text-[#0D1B2A]/90 text-lg leading-relaxed mb-10 font-medium">
                  <Rich text={m.crowns.text} />
                </p>
                <div className="flex flex-wrap gap-4">
                  {m.crowns.links.map(({ label, href }) => (
                    <Link key={href} href={href} className="px-6 py-3 bg-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all">{label}</Link>
                  ))}
                </div>
             </div>
          </div>
        </FadeIn>

      </section>

      <div className="max-w-7xl mx-auto px-4 mt-32 text-center">
        <Link href="/consultation" className="inline-flex px-12 py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
          {m.cta}
        </Link>
      </div>
    </div>
  );
}
