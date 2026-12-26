"use client";

import Image from "next/image";
import Link from "../../LocaleLink";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Quote } from "lucide-react";
import FadeIn from "../../FadeIn";
import Sections, { PageTitle } from "../../Sections";
import { useLanguage } from "../../LanguageContext";
import doctorsByLanguage from "../../../content/doctors";

export default function DoctorsPage({ c }) {
  const { lang, dir, t } = useLanguage();
  const doctors = doctorsByLanguage[lang] || [];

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
      {doctors.length > 0 && (
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-10">
          {doctors.map((doc, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="bg-white rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/20 transition-all duration-500 overflow-hidden group">
                <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-0">
                  {/* Photo */}
                  <div className="relative h-72 md:h-auto md:min-h-[360px] overflow-hidden">
                    <Image
                      src={doc.photo}
                      alt={`${doc.name} — ${doc.title}`}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-linear-to-${dir === 'rtl' ? 'l' : 'r'} from-transparent via-transparent to-white hidden md:block`}></div>
                    <div className="absolute inset-0 bg-linear-to-t from-white via-transparent to-transparent md:hidden"></div>
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="mb-6">
                      <h2 className="text-3xl md:text-4xl font-bold font-outfit text-[#0D1B2A] mb-2">{doc.name}</h2>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[#C9A96E] font-semibold text-lg">{doc.title}</span>
                        <span className="text-gray-300 hidden md:block">•</span>
                        <span className="text-gray-500">{doc.specialty}</span>
                      </div>
                    </div>

                    <div className="mb-8 space-y-4">
                      {doc.credentials.map((cred, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle size={18} className="text-[#C9A96E] mt-1 shrink-0" />
                          <span className="text-gray-600 leading-relaxed">{cred}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-6 relative border border-gray-100">
                      <Quote size={24} className="text-[#C9A96E]/20 absolute top-6 end-6" />
                      <p className="text-gray-600 italic leading-relaxed relative z-10 pe-8">
                        &ldquo;{doc.quote}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
      )}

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
