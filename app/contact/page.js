"use client";

import { useLanguage } from "../LanguageContext";
import { motion } from "framer-motion";
import { Phone, MapPin, MessageCircle, Clock, ArrowRight, Upload, Calendar } from "lucide-react";
import Link from "next/link";
import FadeIn from "../FadeIn";

export default function ContactPage() {
  const { t } = useLanguage();
  const c = t.contact || {};
  const f = c.form || {};
  const info = c.info || {};

  return (
    <div className="bg-white min-h-screen pb-32 pt-20">
      {/* Header */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#C9A96E]/5 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {c.tag || "Get in Touch"}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase"
          >
            {(c.title || "Start the Conversation").split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-[#0D1B2A]/30 italic">{(c.title || "Conversation").split(" ").slice(-1)}</span>
          </motion.h1>
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {c.subtitle || "Our international patient coordinators are ready to assist you."}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Contact Methods */}
          <div className="space-y-8">
            <FadeIn delay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-100 p-10 rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all group">
                   <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center mb-6 group-hover:bg-[#C9A96E]/10 transition-colors">
                      <Phone className="text-[#C9A96E]" size={24} />
                   </div>
                   <h4 className="text-[#0D1B2A] font-black uppercase tracking-widest text-[10px] mb-2">{info.phone || "Phone"}</h4>
                   <a href="tel:+905498728012" className="text-[#0D1B2A] font-bold text-lg hover:text-[#C9A96E] transition-colors">+90 549 872 80 12</a>
                </div>
                <div className="bg-gray-100 p-10 rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all group">
                   <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center mb-6 group-hover:bg-[#C9A96E]/10 transition-colors">
                      <Clock className="text-[#C9A96E]" size={24} />
                   </div>
                   <h4 className="text-[#0D1B2A] font-black uppercase tracking-widest text-[10px] mb-2">{info.hours || "Working Hours"}</h4>
                   <p className="text-[#0D1B2A] font-bold text-sm leading-relaxed">{info.hoursValue || "Mon–Sat: 09:00–19:00"}</p>
                </div>
                <div className="bg-gray-100 p-10 rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all group col-span-1 md:col-span-2">
                   <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center mb-6 group-hover:bg-[#C9A96E]/10 transition-colors">
                      <MessageCircle className="text-[#C9A96E]" size={24} />
                   </div>
                   <h4 className="text-[#0D1B2A] font-black uppercase tracking-widest text-[10px] mb-2">WhatsApp Support</h4>
                   <p className="text-gray-500 text-sm mb-6">Real-time assistance for international inquiries.</p>
                   <a href="https://wa.me/905498728012" className="inline-flex items-center gap-2 text-[#C9A96E] font-black uppercase tracking-widest text-[10px] hover:gap-4 transition-all">
                      Chat on WhatsApp <ArrowRight size={14} />
                   </a>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
               <div className="bg-gray-100 rounded-[3rem] overflow-hidden border border-gray-100 aspect-video relative group">
                  <div className="absolute inset-0 bg-white flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="text-[#C9A96E] mx-auto mb-4" size={48} />
                      <p className="text-[#0D1B2A] font-bold">{info.address || "Address"}</p>
                      <p className="text-gray-500 text-sm mt-2">Kartal, Istanbul, Turkey</p>
                    </div>
                  </div>
               </div>
            </FadeIn>
          </div>

          {/* Booking Card */}
          <div className="space-y-8">
            <FadeIn delay={0.3}>
              <div className="bg-gradient-to-br from-[#C9A96E] to-[#d4b97f] rounded-[3rem] p-12 text-[#0D1B2A] shadow-2xl shadow-[#C9A96E]/20">
                 <h3 className="text-3xl font-black font-outfit mb-6 tracking-tighter">Ready for Your Assessment?</h3>
                 <p className="text-[#0D1B2A]/80 mb-10 leading-relaxed">
                   Skip the wait. Upload your photos or X-rays now and get a preliminary clinical review within 24 hours.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/consultation" className="px-8 py-4 bg-white text-[#0D1B2A] text-center rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all">
                      {t.nav.book}
                    </Link>
                    <Link href="/upload-photos-or-xray" className="px-8 py-4 bg-white text-[#C9A96E] text-center rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all">
                      {t.nav.upload}
                    </Link>
                 </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="bg-gray-100 p-10 rounded-[2.5rem] border border-gray-100">
                <h4 className="text-[#0D1B2A] font-black uppercase tracking-widest text-[10px] mb-6">Patient Support</h4>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  {c.emergency || "For a dental emergency, call immediately."}
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center text-[#C9A96E]">
                      <Calendar size={18} />
                    </div>
                    <span className="text-sm font-bold">Mon–Sat: 09:00–19:00</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </section>
    </div>
  );
}
