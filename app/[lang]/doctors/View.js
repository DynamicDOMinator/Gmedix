"use client";

import Image from "next/image";
import Link from "../../LocaleLink";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import FadeIn from "../../FadeIn";
import Sections, { PageTitle, SectionTitle } from "../../Sections";
import { useLanguage } from "../../LanguageContext";
import getDoctors from "../../../content/doctors";

export default function DoctorsPage({ c }) {
  const { lang, t } = useLanguage();
  const doctors = getDoctors(lang);

  return (
    <div className="bg-white min-h-screen pb-32 pt-20">
      {/* Page Header */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#C9A96E]/5 blur-[120px] rounded-full"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block">
              {c.name}
            </span>
            <PageTitle text={c.h1} className="mb-10" />
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
              {c.lead[0].p}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Doctor Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <FadeIn><SectionTitle>{doctors.title}</SectionTitle></FadeIn>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {doctors.list.map((doc, idx) => (
            <FadeIn key={doc.photo} delay={(idx % 5) * 0.1} className="h-full">
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                title={doctors.profile}
                className="flex flex-col h-full bg-white rounded-3xl border border-gray-100 hover:border-[#C9A96E]/30 transition-all duration-500 overflow-hidden group"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={doc.photo}
                    alt={`${doc.name}, ${doc.specialty}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 250px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-4 md:p-5">
                  <h3 className="text-base md:text-lg font-bold font-outfit text-[#0D1B2A] leading-snug mb-2">{doc.name}</h3>
                  <p className="text-[#A98442] text-xs md:text-sm font-semibold leading-relaxed">{doc.specialty}</p>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </section>

      <Sections items={c.sections} start="gray" />

      {/* Footer CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-[#0D1B2A] mb-8 tracking-tight text-balance">
              {t.cta.title}
            </h2>
            <Link
              href="/medical-tourism/patient-journey"
              className="inline-flex items-center gap-2 bg-[#C9A96E] text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-[#B89A60] transition-colors shadow-xl shadow-[#C9A96E]/20"
            >
              {t.journeyLink}
              <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
