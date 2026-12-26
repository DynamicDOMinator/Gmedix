"use client";

import { useLanguage } from "../LanguageContext";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, Shield } from "lucide-react";
import FadeIn from "../FadeIn";
import BeforeAfterSlider from "../BeforeAfterSlider";
import Gallery from "../Gallery";

export default function ResultsPage() {
  const { t } = useLanguage();

  const caseStudies = [
    {
      title: t.results.case1.title,
      patient: "Michael R.",
      before: "/compare3.webp",
      after: "/compare4.webp",
      treatment: t.results.case1.treatment,
      desc: t.results.case1.desc
    },
    {
      title: t.results.case2.title,
      patient: "James T.",
      before: "/compare2.webp",
      after: "/compare1.webp",
      treatment: t.results.case2.treatment,
      desc: t.results.case2.desc
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-32 pt-24">
      {/* Header */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#C9A96E]/5 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {t.results.tag}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase"
          >
            {t.results.title.split(' ')[0]} <span className="text-[#0D1B2A]/30 italic">{t.results.title.split(' ')[1]}</span>
          </motion.h1>
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {t.results.subtitle}
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {caseStudies.map((caseStudy, idx) => (
          <FadeIn key={idx}>
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="p-4 bg-gray-100 rounded-[3rem] border border-gray-200 shadow-3xl">
                <BeforeAfterSlider 
                  beforeImage={caseStudy.before} 
                  afterImage={caseStudy.after} 
                  patientName={caseStudy.patient} 
                />
              </div>
              <div className="space-y-8">
                <span className="text-[#C9A96E] text-xs font-black uppercase tracking-[0.3em]">{caseStudy.treatment}</span>
                <h2 className="text-4xl md:text-5xl font-black font-outfit text-[#0D1B2A] tracking-tighter">
                  {caseStudy.title}
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed">
                  {caseStudy.desc}
                </p>
                <div className="pt-4 flex flex-wrap gap-4">
                   <div className="px-6 py-3 rounded-xl bg-black/5 border border-gray-100 text-[#0D1B2A] font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                     <CheckCircle2 className="text-[#C9A96E]" size={16} /> 100% Success
                   </div>
                   <div className="px-6 py-3 rounded-xl bg-black/5 border border-gray-100 text-[#0D1B2A] font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                     <Shield className="text-[#C9A96E]" size={16} /> Guaranteed
                   </div>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </section>

      {/* Gallery Section */}
      <section className="py-32 bg-gray-100 border-y border-gray-100 mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
             <h2 className="text-3xl md:text-5xl font-black font-outfit text-[#0D1B2A] mb-6 uppercase tracking-tighter">Clinical Gallery</h2>
             <p className="text-gray-500">A glimpse into our premium treatment environment.</p>
          </div>
          <Gallery images={[
            "/Screenshot1.png", "/Screenshot2.png", "/Screenshot3.png", 
            "/Screenshot4.png", "/Screenshot5.png", "/Screenshot6.png", 
            "/Screenshot7.png", "/Screenshot8.png", "/Screenshot9.png", 
            "/Screenshot10.png"
          ]} />
        </div>
      </section>

      {/* Trust CTA */}
      <div className="mt-32 text-center">
        <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-8">{t.results.ctaTitle}</h2>
        <Link href="/consultation" className="inline-flex px-12 py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
          {t.nav.book}
        </Link>
      </div>
    </div>
  );
}
