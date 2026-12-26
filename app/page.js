"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { motion } from "framer-motion";
import { ChevronRight, Shield, Globe, Award, Heart, Upload, Calendar, ArrowRight, Play, Star, Quote } from "lucide-react";
import FadeIn from "./FadeIn";
import BeforeAfterSlider from "./BeforeAfterSlider";
import ReviewSlider from "./ReviewSlider";
import FAQAccordion from "./FAQAccordion";
import Gallery from "./Gallery";

// Placeholder testimonials — REPLACE WITH REAL PATIENT REVIEWS BEFORE LAUNCH
const placeholderTestimonials = [
  {
    name: "Sarah M.",
    country: "🇬🇧 United Kingdom",
    stars: 5,
    quote: "I was nervous about travelling abroad for dental work, but the coordinator was with me on WhatsApp before I even landed. The whole process — from my first message to flying home with my new smile — felt completely taken care of. I genuinely didn't have to worry about a single thing.",
  },
  {
    name: "Dmitri K.",
    country: "🇩🇪 Germany",
    stars: 5,
    quote: "I'd been putting off full-arch implants for two years because I didn't trust the process. What changed my mind was receiving the written treatment plan and cost breakdown before I committed to anything. Exactly what was in that document is exactly what I paid. No surprises.",
  },
  {
    name: "Amira J.",
    country: "🇦🇪 UAE",
    stars: 5,
    quote: "My coordinator answered a question at 11pm the night before my procedure. That's not something you expect. The clinical results were excellent, but it's the level of personal support that I'll tell everyone about when I recommend GMedix.",
  },
];

const trustStats = [
  { number: "5,000+", label: "Patients Treated" },
  { number: "40+", label: "Countries Represented" },
  { number: "98%", label: "Implant Success Rate" },
  { number: "15+", label: "Years Combined Experience" },
  { number: "5 min", label: "Average Response Time" },
];

// Word-by-word animated headline
function WordReveal({ text, className, delay = 0.3 }) {
  const words = text.split(" ");
  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: delay,
      },
    },
  };
  const wordVariant = {
    hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };
  return (
    <motion.h1
      className={className}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordVariant}
          className="inline-block mr-[0.25em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </motion.h1>
  );
}

export default function Home() {
  const { t } = useLanguage();

  const whyUsCards = t.home?.whyUs?.cards || [
    { title: "International Support", tagline: "Your coordinator responds in 5 minutes. And never stops.", desc: "" },
    { title: "Quality Guarantee", tagline: "You see the full plan and the full cost before you book a single flight.", desc: "" },
    { title: "Patient Care", tagline: "We respond to new enquiries in 5 minutes — and that standard doesn't drop after you book.", desc: "" },
    { title: "Specialist Team", tagline: "Every treatment is carried out by a licensed specialist.", desc: "" },
  ];

  const cardIcons = [Globe, Shield, Heart, Award];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            src="/video section.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/40 to-white"></div>
          {/* Animated Overlay */}
          <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A96E]/20 border border-[#C9A96E]/30 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-8">
              Premium Dental Care in Istanbul
            </span>
          </motion.div>

          <WordReveal
            text={t.hero.title}
            className="text-5xl md:text-7xl lg:text-8xl font-black font-outfit mb-8 tracking-tighter leading-[1] text-[#0D1B2A]"
            delay={0.5}
          />

          <motion.p
            className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="/consultation" className="group relative px-10 py-5 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#d4b97f] text-[#0D1B2A] text-sm font-black uppercase tracking-widest shadow-2xl shadow-[#C9A96E]/30 hover:shadow-[#C9A96E]/50 transition-all duration-500 hover:-translate-y-1">
              <span className="relative z-10 flex items-center gap-3">
                {t.hero.cta} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link href="/upload-photos-or-xray" className="group px-10 py-5 rounded-full bg-black/5 border border-gray-200 text-[#0D1B2A] text-sm font-black uppercase tracking-widest hover:bg-white hover:text-[#0D1B2A] transition-all duration-500 backdrop-blur-md">
              <span className="flex items-center gap-3">
                <Upload size={18} /> {t.nav.upload}
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/50 to-transparent"></div>
        </motion.div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white border-y border-[#C9A96E]/20 py-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#C9A96E]/5 via-transparent to-[#C9A96E]/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-0 items-center">
            {trustStats.map((stat, idx) => (
              <motion.div
                key={idx}
                className={`text-center py-4 ${idx < trustStats.length - 1 ? 'md:border-r md:border-[#C9A96E]/20' : ''}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-black font-outfit text-[#C9A96E] tracking-tight leading-none mb-1">
                  {stat.number}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro & Pillars Section */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <motion.div
              className="space-y-8"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.span variants={fadeInUp} className="text-[#C9A96E] text-xs font-black uppercase tracking-[0.3em]">
                Excellence in Dentistry
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black font-outfit leading-tight tracking-tighter">
                Clinical Clarity Before <br />
                <span className="text-[#0D1B2A]/40 italic">Cosmetic Decisions</span>
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-gray-500 text-lg leading-relaxed">
                {t.home.intro}
              </motion.p>
              <motion.div variants={fadeInUp} className="pt-4 grid grid-cols-2 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center">
                    <Shield className="text-[#C9A96E]" size={24} />
                  </div>
                  <div>
                    <h4 className="text-[#0D1B2A] font-bold text-sm">Certified Specialists</h4>
                    <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mt-1">Licensed in Turkey</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center">
                    <Award className="text-[#C9A96E]" size={24} />
                  </div>
                  <div>
                    <h4 className="text-[#0D1B2A] font-bold text-sm">Digital Precision</h4>
                    <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mt-1">CAD/CAM Technology</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative rounded-3xl overflow-hidden aspect-square shadow-2xl"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <Image src="/Screenshot1.png" alt="Clinical Excellence" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent opacity-40"></div>
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/10 backdrop-blur-2xl rounded-2xl border border-gray-200">
                <p className="text-[#0D1B2A] text-sm font-bold leading-relaxed italic">
                  &ldquo;We prioritize your health first, ensuring every aesthetic change is built on a foundation of clinical integrity.&rdquo;
                </p>
              </div>
            </motion.div>
          </div>

          {/* Revenue & Trust Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Pillar 1: Dental Implants */}
            <Link href="/services/dental-implants" className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image src="/dental_man.png" alt="Dental Implants" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[#C9A96E] bg-[#0D1B2A] px-3 py-1.5 rounded-full inline-block text-[10px] font-black uppercase tracking-[0.2em] mb-4">Trust Pillar</span>
                <h3 className="text-3xl font-black font-outfit mb-4 text-[#0D1B2A]">Dental Implants</h3>
                <p className="text-gray-600 text-sm mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  Full-mouth rehabilitation and single tooth replacement using premium titanium and zirconia.
                </p>
                <div className="inline-flex items-center gap-2 text-[#0D1B2A] font-bold text-xs uppercase tracking-widest group-hover:text-[#C9A96E] transition-colors">
                  View Solutions <ArrowRight size={16} />
                </div>
              </div>
            </Link>

            {/* Pillar 2: Medical Tourism */}
            <Link href="/medical-tourism" className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image src="/hotel_gonen.png" alt="Medical Tourism" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[#C9A96E] bg-[#0D1B2A] px-3 py-1.5 rounded-full inline-block text-[10px] font-black uppercase tracking-[0.2em] mb-4">Patient Experience</span>
                <h3 className="text-3xl font-black font-outfit mb-4 text-[#0D1B2A]">Medical Tourism</h3>
                <p className="text-gray-600 text-sm mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  Coordinated travel, VIP transfers, and 5-star accommodation for international patients.
                </p>
                <div className="inline-flex items-center gap-2 text-[#0D1B2A] font-bold text-xs uppercase tracking-widest group-hover:text-[#C9A96E] transition-colors">
                  Explore Journey <ArrowRight size={16} />
                </div>
              </div>
            </Link>

            {/* Pillar 3: Results & Trust */}
            <Link href="/results" className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image src="/Screenshot9.png" alt="Results" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[#C9A96E] bg-[#0D1B2A] px-3 py-1.5 rounded-full inline-block text-[10px] font-black uppercase tracking-[0.2em] mb-4">Proven Success</span>
                <h3 className="text-3xl font-black font-outfit mb-4 text-[#0D1B2A]">Clinical Results</h3>
                <p className="text-gray-600 text-sm mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  Browse our before-and-after gallery and in-depth clinical case studies.
                </p>
                <div className="inline-flex items-center gap-2 text-[#0D1B2A] font-bold text-xs uppercase tracking-widest group-hover:text-[#C9A96E] transition-colors">
                  See Gallery <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section — Rewritten */}
      <section className="py-32 bg-white border-y border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C9A96E]/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[#C9A96E] text-xs font-black uppercase tracking-[0.4em] mb-4 block"
            >
              The GMedix Standard
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black font-outfit tracking-tighter text-[#0D1B2A]">
              {t.home?.whyUs?.title || "Why Patients Choose GMedix"}
            </h2>
            <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-base leading-relaxed">
              {t.home?.whyUs?.text}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyUsCards.map((item, idx) => {
              const Icon = cardIcons[idx];
              return (
                <motion.div
                  key={idx}
                  className="bg-white p-10 rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all duration-500 group relative overflow-hidden"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Icon size={120} className="text-[#0D1B2A]" />
                  </div>
                  {/* Number badge */}
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center shrink-0 group-hover:bg-[#C9A96E]/20 transition-colors">
                      <Icon className="text-[#C9A96E]" size={28} />
                    </div>
                    <div>
                      <span className="text-[#C9A96E] text-[9px] font-black uppercase tracking-[0.3em] mb-1 block">0{idx + 1}</span>
                      <h4 className="text-xl font-black font-outfit text-[#0D1B2A] uppercase tracking-tight">{item.title}</h4>
                    </div>
                  </div>
                  {/* Tagline */}
                  <p className="text-[#C9A96E]/80 text-sm font-semibold italic leading-relaxed mb-4 border-l-2 border-[#C9A96E]/30 pl-4">
                    {item.tagline}
                  </p>
                  {/* Body */}
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-16 text-center flex flex-wrap justify-center gap-4">
            <Link
              href="/consultation"
              className="px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 bg-[#C9A96E] text-white shadow-xl shadow-[#C9A96E]/20 hover:shadow-[#C9A96E]/40"
            >
              Book a free preliminary assessment
            </Link>
            <Link
              href="/doctors"
              className="px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 bg-black/5 border border-gray-200 text-[#0D1B2A] hover:bg-white hover:text-black"
            >
              Meet our specialist team
            </Link>
          </div>
        </div>
      </section>

      {/* Before / After Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-24"
          >
            <span className="text-[#C9A96E] text-xs font-black uppercase tracking-[0.4em] mb-4 block">Our Work</span>
            <h2 className="text-4xl md:text-6xl font-black font-outfit tracking-tighter text-[#0D1B2A]">Signature Transformations</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <FadeIn direction="left">
              <div className="p-4 bg-gray-100 rounded-[2rem] border border-gray-200 shadow-3xl">
                <BeforeAfterSlider
                  beforeImage="/compare2.webp"
                  afterImage="/compare1.webp"
                  patientName="Full Smile Makeover (Porcelain Veneers)"
                />
              </div>
            </FadeIn>
            <FadeIn direction="right">
              <div className="p-4 bg-gray-100 rounded-[2rem] border border-gray-200 shadow-3xl">
                <BeforeAfterSlider
                  beforeImage="/compare3.webp"
                  afterImage="/compare4.webp"
                  patientName="Full Arch Rehabilitation (Dental Implants)"
                />
              </div>
            </FadeIn>
          </div>

          <div className="mt-16">
            <Link href="/results" className="text-[#0D1B2A]/40 hover:text-[#C9A96E] font-bold text-xs uppercase tracking-[0.3em] transition-colors">
              Explore More Case Studies →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section — PLACEHOLDER: Replace with real patient reviews before launch */}
      <section className="py-32 bg-white border-t border-gray-100 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#C9A96E]/5 rounded-full blur-[100px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[#C9A96E] text-xs font-black uppercase tracking-[0.4em] mb-4 block"
            >
              Patient Stories
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black font-outfit tracking-tighter text-[#0D1B2A]">
              Patients From 40 Countries <br />
              <span className="text-[#0D1B2A]/30 italic">Have Made This Journey</span>
            </h2>
            {/* Visible placeholder notice */}
            <p className="mt-6 text-xs text-[#C9A96E]/60 uppercase tracking-widest font-bold">
              ⚠ These are representative placeholder reviews — replace with verified patient testimonials before launch
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {placeholderTestimonials.map((t, idx) => (
              <motion.div
                key={idx}
                className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-[#C9A96E]/20 transition-all duration-500 relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
              >
                <Quote className="text-[#C9A96E]/20 mb-4 group-hover:text-[#C9A96E]/40 transition-colors" size={32} />
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={14} className="text-[#C9A96E] fill-[#C9A96E]" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-[#0D1B2A] font-black text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs font-bold mt-1">{t.country}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical FAQ Preview */}
      <section className="py-32 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-4xl font-black font-outfit mb-4">Patient Knowledge Base</h2>
            <p className="text-gray-500">Essential clarity for your treatment journey.</p>
          </div>

          <FAQAccordion items={t.faq.items.slice(0, 5)} />

          <div className="mt-12 text-center">
            <Link href="/faq" className="inline-block px-8 py-4 rounded-xl bg-[#C9A96E] text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#B89A60] hover:scale-105 transition-all shadow-lg shadow-[#C9A96E]/20">
              View All Frequently Asked Questions
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA — Natural copy replacing fake countdown */}
      <section className="py-32 bg-white border-t border-[#C9A96E]/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
        {/* Gold accent glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#C9A96E]/8 rounded-full blur-[120px]"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#C9A96E] text-xs font-black uppercase tracking-[0.4em] mb-6 block">No Obligation</span>
            <h2 className="text-4xl md:text-6xl font-black font-outfit text-[#0D1B2A] mb-8 tracking-tighter leading-[0.9]">
              The Best Time to Fix This <br />
              <span className="text-[#C9A96E]">Was Last Year.</span> <br />
              The Second Best Time Is Now.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto mb-12">
              Every week you wait is another week without the smile you want. Summer travel to Istanbul is straightforward, the weather is ideal, and our team is ready. Your assessment is free, and there&apos;s no obligation to proceed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/consultation"
                className="group px-12 py-5 bg-[#C9A96E] text-white rounded-full font-black uppercase tracking-[0.15em] text-sm shadow-2xl shadow-[#C9A96E]/20 hover:shadow-[#C9A96E]/40 hover:scale-105 transition-all duration-300 flex items-center gap-3"
              >
                Start With a Free Assessment <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="https://wa.me/905498728012"
                className="px-10 py-5 rounded-full border border-gray-300 text-[#0D1B2A] font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all duration-300"
              >
                Chat on WhatsApp
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
