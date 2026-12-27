"use client";

import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import Link from "../../LocaleLink";
import { PageTitle } from "../../Sections";
import Image from "next/image";
import { Plane, Hotel, Car, Globe, Heart, Shield, ArrowRight } from "lucide-react";
import FadeIn from "../../FadeIn";

const icons = [Hotel, Car, Globe, Plane, Shield, Heart];
const cards = [
  { href: "/medical-tourism/packages", image: "/Screenshot3.png?v=gmedix" },
  { href: "/medical-tourism/patient-journey", image: "/Screenshot5.png?v=gmedix" },
];

export default function MedicalTourismPage({ c }) {
  const { t } = useLanguage();

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/hotel_gonen.png" alt={c.name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/40 to-white"></div>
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
            {c.lead}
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
            <Link href="#logistics" className="px-10 py-5 bg-black/5 backdrop-blur-md border border-gray-200 text-[#0D1B2A] rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all">
              {c.logistics.title}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Logistics Grid */}
      <section id="logistics" className="py-32 bg-gray-100 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-6">
              {c.logistics.title}
            </h2>
            <p className="text-gray-500">{c.logistics.text}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {c.logistics.items.map((item, idx) => {
              const Icon = icons[idx];
              return (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all duration-500 h-full group">
                  <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-8 group-hover:bg-[#C9A96E]/10 transition-colors">
                    <Icon className="text-[#C9A96E]" size={32} />
                  </div>
                  <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4 tracking-tight">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tourism Sub-Pillars */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {cards.map((card, idx) => (
              <Link key={card.href} href={card.href} className="group relative h-[400px] rounded-[3rem] overflow-hidden shadow-2xl">
                <Image src={card.image} alt={c.cards[idx].title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent"></div>
                <div className="absolute bottom-0 start-0 p-12">
                  <h3 className="text-4xl font-black font-outfit text-[#0D1B2A] mb-4">{c.cards[idx].title}</h3>
                  <p className="text-gray-600 text-sm mb-6">{c.cards[idx].text}</p>
                  <div className="inline-flex items-center gap-2 text-[#C9A96E] font-black text-xs uppercase tracking-widest">
                    {t.learnMore} <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-white text-[#0D1B2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl text-center lg:text-start">
            <h2 className="text-4xl lg:text-6xl font-black font-outfit tracking-tighter mb-6">{c.cta.title}</h2>
            <p className="text-gray-600 text-lg">{c.cta.text}</p>
          </div>
          <div className="shrink-0">
            <Link href="/consultation" className="px-12 py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
              {c.cta.button}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
