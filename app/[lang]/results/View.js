"use client";

import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import Link from "../../LocaleLink";
import ReviewCards from "../../ReviewCards";
import Sections, { PageTitle, find, paragraphs } from "../../Sections";
import { CheckCircle2, Shield } from "lucide-react";
import FadeIn from "../../FadeIn";
import BeforeAfterSlider from "../../BeforeAfterSlider";
import Gallery from "../../Gallery";

const caseImages = [
  { before: "/compare3.webp", after: "/compare4.webp" },
  { before: "/compare2.webp", after: "/compare1.webp" },
];

export default function ResultsPage({ c }) {
  const { t } = useLanguage();
  const r = t.results;
  const [examples, photos] = c.sections;
  const reviews = c.sections.at(-1);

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
            {c.name}
          </motion.span>
          <PageTitle text={c.h1} />
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {r.intro}
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {r.cases.map((s, idx) => ({ ...s, ...caseImages[idx] })).map((caseStudy, idx) => (
          <FadeIn key={idx}>
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="p-4 bg-gray-100 rounded-[3rem] border border-gray-200 shadow-3xl">
                <BeforeAfterSlider 
                  beforeImage={caseStudy.before} 
                  afterImage={caseStudy.after}
                  labels={t.beforeAfter}  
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
                     <CheckCircle2 className="text-[#C9A96E]" size={16} /> {r.badges[0]}
                   </div>
                   <div className="px-6 py-3 rounded-xl bg-black/5 border border-gray-100 text-[#0D1B2A] font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                     <Shield className="text-[#C9A96E]" size={16} /> {r.badges[1]}
                   </div>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black font-outfit text-[#0D1B2A] mb-6 tracking-tighter rtl:leading-snug">{reviews.h}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">{paragraphs(reviews)[0]}</p>
        </div>
        <ReviewCards section={reviews} />
      </section>

      {/* Gallery Section */}
      <section className="py-32 bg-gray-100 border-y border-gray-100 mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
             <h2 className="text-3xl md:text-5xl font-black font-outfit text-[#0D1B2A] mb-6 tracking-tighter">{r.galleryTitle}</h2>
             <p className="text-gray-500">{r.galleryText}</p>
          </div>
          <Gallery alt={r.galleryTitle} images={[
            "/Screenshot1.png", "/Screenshot2.png", "/Screenshot3.png", 
            "/Screenshot4.png", "/Screenshot5.png", "/Screenshot6.png", 
            "/Screenshot7.png", "/Screenshot8.png", "/Screenshot9.png", 
            "/Screenshot10.png"
          ]} />
        </div>
      </section>

      <Sections items={[examples, photos]} />

      {/* Trust CTA */}
      <div className="mt-24 text-center px-4">
        <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-8">{find(reviews, "btn")}</h2>
        <Link href="/consultation" className="inline-flex px-12 py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
          {t.nav.book}
        </Link>
      </div>
    </div>
  );
}
