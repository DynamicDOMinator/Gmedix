"use client";

import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import Link from "../../LocaleLink";
import Sections, { PageTitle, References, closing } from "../../Sections";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

const services = [
  { id: "general", href: "/services/general-dentistry", image: "/Screenshot1.png?v=gmedix" },
  { id: "cosmetic", href: "/services/cosmetic-dentistry", image: "/hollywood_smile.png" },
  { id: "implants", href: "/services/dental-implants", image: "/dental_man.png" },
  { id: "orthodontics", href: "/services/orthodontics", image: "/Screenshot4.png?v=gmedix" },
  { id: "endodontics", href: "/services/endodontics", image: "/Screenshot7.png?v=gmedix" },
  { id: "oral_surgery", href: "/services/oral-surgery", image: "/Screenshot10.png?v=gmedix" },
  { id: "periodontics", href: "/services/periodontics", image: "/dental_implants.png" },
  { id: "veneers", href: "/veneers", image: "/Screenshot8.png?v=gmedix" },
  { id: "crowns", href: "/zirconia-crowns", image: "/Screenshot9.png?v=gmedix" },
];

export default function ServicesPage({ c }) {
  const { t } = useLanguage();
  const end = closing(c.sections.at(-1));

  return (
    <div className="bg-white min-h-screen pt-12 pb-32">
      {/* Header */}
      <section className="relative py-24 overflow-hidden">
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
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            {c.lead[0].p}
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, idx) => ({ ...s, ...t.serviceCards[s.id] })).map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-gray-100 rounded-[2.5rem] border border-gray-100 overflow-hidden hover:border-[#C9A96E]/30 transition-all duration-500 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2035] to-transparent opacity-60"></div>
              </div>
              <div className="p-10 flex-grow flex flex-col">
                <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4 tracking-tight group-hover:text-[#C9A96E] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">
                  {service.desc}
                </p>
                <div className="mt-auto">
                  <Link 
                    href={service.href}
                    className="inline-flex items-center gap-2 text-[#0D1B2A] text-[10px] font-black uppercase tracking-widest group-hover:gap-4 transition-all"
                  >
                    {t.learnMore} <ChevronRight size={14} className="text-[#C9A96E]" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="mt-24">
        <Sections items={c.sections.slice(0, -1)} start="gray" />
      </div>

      {/* Trust Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-gradient-to-r from-[#C9A96E] to-[#d4b97f] rounded-[3rem] p-12 lg:p-20 text-center lg:text-start flex flex-col lg:flex-row items-center justify-between gap-12 shadow-2xl shadow-[#C9A96E]/20">
          <div className="max-w-2xl">
            <h2 className="text-3xl lg:text-5xl font-black font-outfit text-[#0D1B2A] mb-6 tracking-tighter">
              {end.title}
            </h2>
            <p className="text-[#0D1B2A]/80 text-lg">
              {end.text.join(" ")}
            </p>
          </div>
          <div className="shrink-0 flex flex-col sm:flex-row gap-4">
            <Link href="/consultation" className="px-10 py-5 bg-white text-[#0D1B2A] rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all text-xs">
              {t.nav.book}
            </Link>
            <Link href="/upload-photos-or-xray" className="px-10 py-5 bg-white text-[#C9A96E] rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all text-xs">
              {t.nav.upload}
            </Link>
          </div>
        </div>
      </section>

      <References refs={end.refs} />
    </div>
  );
}
