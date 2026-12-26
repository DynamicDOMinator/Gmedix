"use client";

import { useLanguage } from "../LanguageContext";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Plane, Hotel, Car, Globe, Heart, Shield, Clock, ArrowRight } from "lucide-react";
import FadeIn from "../FadeIn";

export default function MedicalTourismPage() {
  const { t } = useLanguage();
  const d = t.tourism.hub;

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/hotel_gonen.png" alt="Medical Tourism" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/40 to-white"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            Your Journey, Fully Coordinated
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 leading-[0.9]"
          >
            {d.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-12"
          >
            {d.body}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link href="/consultation" className="px-10 py-5 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-2xl shadow-[#C9A96E]/30">
              Get My Travel Plan
            </Link>
            <Link href="#logistics" className="px-10 py-5 bg-black/5 backdrop-blur-md border border-gray-200 text-[#0D1B2A] rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all">
              View Logistics
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Logistics Grid */}
      <section id="logistics" className="py-32 bg-gray-100 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-6">
              Complete <span className="text-[#0D1B2A]/30 italic">Logistics</span>
            </h2>
            <p className="text-gray-500">We handle the details so you can focus on your recovery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Hotel, title: "5-Star Accommodation", desc: "Partnerships with premium hotels like Gönen Hotel Istanbul, located near the clinic." },
              { icon: Car, title: "VIP Transfers", desc: "Private airport pickup and clinic transfers in luxury vehicles." },
              { icon: Globe, title: "Multilingual Support", desc: "Dedicated coordinators speaking English, Russian, and Spanish." },
              { icon: Plane, title: "Flight Assistance", desc: "Guidance on booking the best routes and arrival times." },
              { icon: Shield, title: "Travel Insurance", desc: "Information on specific medical tourism insurance providers." },
              { icon: Heart, title: "Post-Treatment Care", desc: "Coordinated follow-ups and aftercare support once you return home." }
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all duration-500 h-full group">
                  <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-8 group-hover:bg-[#C9A96E]/10 transition-colors">
                    <item.icon className="text-[#C9A96E]" size={32} />
                  </div>
                  <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4 uppercase tracking-tight">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tourism Sub-Pillars */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Treatment Packages */}
            <Link href="/medical-tourism/packages" className="group relative h-[400px] rounded-[3rem] overflow-hidden shadow-2xl">
              <Image src="/Screenshot3.png" alt="Packages" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-12">
                <h3 className="text-4xl font-black font-outfit text-[#0D1B2A] mb-4">Treatment Packages</h3>
                <p className="text-gray-600 text-sm mb-6">Inclusive bundles for Implants and Hollywood Smile.</p>
                <div className="inline-flex items-center gap-2 text-[#C9A96E] font-black text-xs uppercase tracking-widest">
                  View Packages <ArrowRight size={16} />
                </div>
              </div>
            </Link>

            {/* Patient Journey */}
            <Link href="/medical-tourism/patient-journey" className="group relative h-[400px] rounded-[3rem] overflow-hidden shadow-2xl">
              <Image src="/Screenshot5.png" alt="Journey" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-12">
                <h3 className="text-4xl font-black font-outfit text-[#0D1B2A] mb-4">Patient Journey</h3>
                <p className="text-gray-600 text-sm mb-6">Step-by-step roadmap from inquiry to aftercare.</p>
                <div className="inline-flex items-center gap-2 text-[#C9A96E] font-black text-xs uppercase tracking-widest">
                  See the Roadmap <ArrowRight size={16} />
                </div>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-white text-[#0D1B2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl text-center lg:text-left">
            <h2 className="text-4xl lg:text-6xl font-black font-outfit tracking-tighter mb-6">Ready to travel <br /> for your new smile?</h2>
            <p className="text-gray-600 text-lg">Our travel coordinators are standing by to help you plan every detail.</p>
          </div>
          <div className="shrink-0">
            <Link href="/consultation" className="px-12 py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
              Request Travel Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
