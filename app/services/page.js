"use client";

import { useLanguage } from "../LanguageContext";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Shield, Clock, Zap, Star } from "lucide-react";
import FadeIn from "../FadeIn";

export default function ServicesPage() {
  const { t } = useLanguage();
  const list = t.services?.list || {};

  const services = [
    {
      id: "general-dentistry",
      title: list.general_dentistry?.title || "General Dentistry",
      href: "/services/general-dentistry",
      image: "/Screenshot1.png",
      desc: list.general_dentistry?.description || "Prevention-led care including cleanings, fillings, and family dentistry.",
      tags: ["Checkups", "Fillings"]
    },
    {
      id: "cosmetic-dentistry",
      title: list.cosmetic_dentistry?.title || "Cosmetic Dentistry",
      href: "/services/cosmetic-dentistry",
      image: "/hollywood_smile.png",
      desc: list.cosmetic_dentistry?.description || "Veneers, teeth whitening, and Hollywood Smile transformations.",
      tags: ["Veneers", "Whitening"]
    },
    {
      id: "dental-implants",
      title: list.implants?.title || "Dental Implants",
      href: "/services/dental-implants",
      image: "/dental_man.png",
      desc: "Single tooth to full-arch restoration with titanium or zirconia.",
      tags: ["All-on-4", "Bone Graft"]
    },
    {
      id: "orthodontics",
      title: list.orthodontics?.title || "Orthodontics",
      href: "/services/orthodontics",
      image: "/Screenshot4.png",
      desc: list.orthodontics?.description || "Invisalign and traditional braces for children and adults.",
      tags: ["Invisalign", "Braces"]
    },
    {
      id: "endodontics",
      title: list.endodontics?.title || "Endodontics",
      href: "/services/endodontics",
      image: "/Screenshot7.png",
      desc: list.endodontics?.description || "Root canal therapy and saving damaged teeth with precision.",
      tags: ["Root Canal"]
    },
    {
      id: "oral-surgery",
      title: list.oral_surgery?.title || "Oral Surgery",
      href: "/services/oral-surgery",
      image: "/Screenshot10.png",
      desc: list.oral_surgery?.description || "Wisdom teeth extraction and complex surgical procedures.",
      tags: ["Extraction", "Grafting"]
    }
  ];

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
            {({ en: "Clinical Excellence", ru: "Клиническое совершенство", de: "Clinical Excellence", ar: "Clinical Excellence", es: "Excelencia Clínica" }[t.lang] || "Clinical Excellence")}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase"
          >
            {({ en: "Our Dental ", ru: "Наши ", de: "Our Dental ", ar: "Our Dental ", es: "Nuestros " }[t.lang] || "Our Dental ")} 
            <span className="text-[#0D1B2A]/30 italic">{({ en: "Services", ru: "Услуги", de: "Services", ar: "Services", es: "Servicios" }[t.lang] || "Services")}</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            {({ en: "We provide a comprehensive range of dental treatments built on clinical integrity and state-of-the-art technology.", ru: "Мы предоставляем полный спектр стоматологических услуг, основанных на клинической целостности и современных технологиях.", de: "We provide a comprehensive range of dental treatments built on clinical integrity and state-of-the-art technology.", ar: "We provide a comprehensive range of dental treatments built on clinical integrity and state-of-the-art technology.", es: "Ofrecemos una amplia gama de tratamientos dentales basados en la integridad clínica y la tecnología de vanguardia." }[t.lang] || "We provide a comprehensive range of dental treatments built on clinical integrity and state-of-the-art technology.")
            }
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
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
                <div className="absolute top-6 right-6 flex gap-2">
                  {service.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-[9px] font-black text-[#0D1B2A] uppercase tracking-widest border border-gray-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-10 flex-grow flex flex-col">
                <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4 uppercase tracking-tight group-hover:text-[#C9A96E] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">
                  {service.desc}
                </p>
                <div className="mt-auto">
                  <Link 
                    href={service.href}
                    className="inline-flex items-center gap-2 text-white text-[10px] font-black uppercase tracking-widest group-hover:gap-4 transition-all"
                  >
                    {({ en: "View Details", ru: "Подробнее", de: "View Details", ar: "View Details", es: "Ver Detalles" }[t.lang] || "View Details")} <ChevronRight size={14} className="text-[#C9A96E]" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="bg-gradient-to-r from-[#C9A96E] to-[#d4b97f] rounded-[3rem] p-12 lg:p-20 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-12 shadow-2xl shadow-[#C9A96E]/20">
          <div className="max-w-2xl">
            <h2 className="text-3xl lg:text-5xl font-black font-outfit text-[#0D1B2A] mb-6 tracking-tighter uppercase">
              {({ en: "Not sure which treatment is right for you?", ru: "Не уверены, какое лечение вам подходит?", de: "Not sure which treatment is right for you?", ar: "Not sure which treatment is right for you?", es: "¿No está seguro de qué tratamiento es el adecuado?" }[t.lang] || "Not sure which treatment is right for you?")}
            </h2>
            <p className="text-[#0D1B2A]/80 text-lg">
              {({ en: "Start with a free digital assessment. Our clinical team will review your case and provide preliminary options.", ru: "Начните с бесплатной цифровой оценки. Наша команда изучит ваш случай и предложит варианты.", de: "Start with a free digital assessment. Our clinical team will review your case and provide preliminary options.", ar: "Start with a free digital assessment. Our clinical team will review your case and provide preliminary options.", es: "Comience con una evaluación digital gratuita. Nuestro equipo clínico revisará su caso y ofrecerá opciones preliminares." }[t.lang] || "Start with a free digital assessment. Our clinical team will review your case and provide preliminary options.")
              }
            </p>
          </div>
          <div className="shrink-0 flex flex-col sm:flex-row gap-4">
            <Link href="/consultation" className="px-10 py-5 bg-white text-[#0D1B2A] rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all text-xs">
              {t.nav?.book || "Book Assessment"}
            </Link>
            <Link href="/upload-photos-or-xray" className="px-10 py-5 bg-white text-[#C9A96E] rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all text-xs">
              {t.nav?.upload || "Upload Files"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
