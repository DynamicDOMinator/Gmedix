"use client";

import { useLanguage } from "../LanguageContext";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Award, Shield, Globe, Heart } from "lucide-react";
import FadeIn from "../FadeIn";

const valueIcons = [Shield, Award, Heart, Globe];

export default function AboutPage() {
  const { t } = useLanguage();
  const a = t.about || {};

  return (
    <div className="bg-white min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#C9A96E]/5 blur-[120px] rounded-full" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block">
            {a.tag || "Our Clinical Identity"}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase">
            {(a.title || "About GMedix").split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-[#0D1B2A]/30 italic">{(a.title || "GMedix").split(" ").slice(-1)}</span>
          </motion.h1>
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {a.subtitle || "A coordinated dental and medical tourism platform."}
          </p>
        </div>
      </section>

      {/* Stats */}
      {a.stats && (
        <section className="border-y border-gray-100 bg-gray-100/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {a.stats.map((stat, idx) => (
                <FadeIn key={idx} delay={idx * 0.1}>
                  <div>
                    <div className="text-4xl font-black font-outfit text-[#C9A96E] mb-2">{stat.value}</div>
                    <div className="text-gray-500 text-xs font-bold uppercase tracking-widest">{stat.label}</div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mission */}
      <section className="py-32 bg-gray-100 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <FadeIn direction="left">
              <div className="space-y-8">
                <span className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em]">
                  {a.mission?.tag || "Our Mission"}
                </span>
                <h2 className="text-4xl md:text-5xl font-black font-outfit text-[#0D1B2A] tracking-tighter uppercase">
                  {a.mission?.title || "Excellence in Every Procedure"}
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed">{a.mission?.text}</p>
              </div>
            </FadeIn>
            <FadeIn direction="right">
              <div className="relative rounded-[3rem] overflow-hidden aspect-square shadow-2xl">
                <Image src="/Screenshot8.png" alt="Clinical Environment" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent opacity-40" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      {a.values && (
        <section className="py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {a.values.map((val, idx) => {
                const Icon = valueIcons[idx];
                return (
                  <FadeIn key={idx} delay={idx * 0.1}>
                    <div className="bg-gray-100 p-10 rounded-[2.5rem] border border-gray-100 h-full group hover:border-[#C9A96E]/30 transition-all">
                      <div className="w-14 h-14 rounded-2xl bg-black/5 flex items-center justify-center mb-8 group-hover:bg-[#C9A96E]/10 transition-colors">
                        <Icon className="text-[#C9A96E]" size={28} />
                      </div>
                      <h3 className="text-[#0D1B2A] font-black uppercase tracking-tight text-xl mb-4">{val.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-32 bg-[#C9A96E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-black font-outfit mb-8 tracking-tighter">
            {a.cta || "Book a Free Assessment"}
          </h2>
          <Link href="/consultation" className="inline-flex px-12 py-6 bg-white text-[#0D1B2A] rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
            {t.nav.book}
          </Link>
        </div>
      </section>
    </div>
  );
}
