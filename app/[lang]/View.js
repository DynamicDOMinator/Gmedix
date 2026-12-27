"use client";

import Image from "next/image";
import Link from "../LocaleLink";
import { useLanguage } from "../LanguageContext";
import { motion } from "framer-motion";
import { Shield, Globe, Award, Heart, Upload, ArrowRight } from "lucide-react";
import FadeIn from "../FadeIn";
import BeforeAfterSlider from "../BeforeAfterSlider";
import FAQAccordion from "../FAQAccordion";
import ReviewCards from "../ReviewCards";
import Sections, { Rich, closing, find, paragraphs, splitItem } from "../Sections";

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
      {words.map((word, i) => [
        <motion.span
          key={i}
          variants={wordVariant}
          className="inline-block me-[0.25em] last:me-0"
        >
          {word}
        </motion.span>,
        // A real space of no width: search engines and screen readers get separate words, the look stays the same.
        <span key={`${i}-space`} className="text-[0px]"> </span>,
      ])}
    </motion.h1>
  );
}

const cardIcons = [Globe, Shield, Heart, Award];
const pillarImages = ["/dental_man.png", "/Screenshot9.png?v=gmedix", "/hollywood_smile.png", "/Screenshot4.png?v=gmedix", "/dental_implants.png", "/hotel_gonen.png"];

export default function Home({ c, reviews }) {
  const { t } = useLanguage();
  const h = t.home;

  const [care, treatments, steps, support, cost, stories, faq, end] = c.sections;
  const [intro, howItStarts] = c.lead.filter((b) => b.p).map((b) => b.p);
  const [ctaAssessment, ctaWhatsApp] = c.lead.filter((b) => b.btn).map((b) => b.btn);
  const promises = paragraphs(care).map((p) => splitItem(p.replace(/^\*\*\d+\.\s*/, "**")));

  // "**"I want to chew again."** text [Page](/link)" -> card
  const pillars = paragraphs(treatments).map((p) => {
    const { title, desc } = splitItem(p);
    const link = desc.match(/\[([^\]]+)\]\((\/[^)]*)\)\s*$/);
    return {
      title,
      text: link ? desc.slice(0, link.index).trim() : desc,
      label: link ? link[1] : t.nav.upload,
      href: link ? link[2] : "/upload-photos-or-xray",
    };
  });
  pillars.push({ ...h.resultsPillar, href: "/results" });
  const cta = closing(end);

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
              {h.tag}
            </span>
          </motion.div>

          <WordReveal
            text={c.h1}
            className="text-4xl md:text-6xl lg:text-7xl font-black font-outfit mb-8 tracking-tighter leading-[1.05] rtl:leading-[1.3] text-[#0D1B2A]"
            delay={0.5}
          />

          <motion.p
            className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {intro}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="/consultation" className="group relative px-10 py-5 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#d4b97f] text-[#0D1B2A] text-sm font-black uppercase tracking-widest shadow-2xl shadow-[#C9A96E]/30 hover:shadow-[#C9A96E]/50 transition-all duration-500 hover:-translate-y-1">
              <span className="relative z-10 flex items-center gap-3">
                {ctaAssessment} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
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
            {t.facts.map((stat, idx) => (
              <motion.div
                key={idx}
                className={`text-center py-4 ${idx < t.facts.length - 1 ? 'md:border-e md:border-[#C9A96E]/20' : ''}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="text-2xl md:text-3xl font-black font-outfit text-[#C9A96E] tracking-tight leading-none mb-2">
                  {stat.value}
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
                {h.introTag}
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black font-outfit leading-tight tracking-tighter">
                {care.h}
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-gray-500 text-lg leading-relaxed">
                {howItStarts}
              </motion.p>
              <motion.div variants={fadeInUp} className="pt-4 grid grid-cols-2 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center">
                    <Shield className="text-[#C9A96E]" size={24} />
                  </div>
                  <div>
                    <h4 className="text-[#0D1B2A] font-bold text-sm">{h.badges[0].title}</h4>
                    <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mt-1">{h.badges[0].text}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center">
                    <Award className="text-[#C9A96E]" size={24} />
                  </div>
                  <div>
                    <h4 className="text-[#0D1B2A] font-bold text-sm">{h.badges[1].title}</h4>
                    <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mt-1">{h.badges[1].text}</p>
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
              <Image src="/Screenshot1.png?v=gmedix" alt={h.workTitle} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent opacity-40"></div>
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/10 backdrop-blur-2xl rounded-2xl border border-gray-200">
                <p className="text-[#0D1B2A] text-sm font-bold leading-relaxed italic">
                  {h.quote}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Promises */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-32">
            {promises.map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} className={`h-full ${idx < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
                <div className="bg-gray-100 p-10 rounded-[2.5rem] border border-gray-100 h-full hover:border-[#C9A96E]/30 transition-all">
                  <h3 className="text-[#0D1B2A] font-black tracking-tight text-xl mb-4">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed"><Rich text={item.desc} /></p>
                </div>
              </FadeIn>
            ))}
          </div>

          <h2 className="text-4xl md:text-5xl font-black font-outfit tracking-tighter text-[#0D1B2A] text-center mb-16 text-balance rtl:leading-snug">{treatments.h}</h2>

          {/* Revenue & Trust Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pillars.map((p, idx) => (
              <Link key={p.href} href={p.href} className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <Image src={pillarImages[idx]} alt={p.label} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent"></div>
                <div className="absolute bottom-0 start-0 p-10 w-full">
                  <h3 className="text-2xl font-black font-outfit mb-4 text-[#0D1B2A]">{p.title}</h3>
                  <p className="text-gray-600 text-sm mb-6">{p.text}</p>
                  <div className="inline-flex items-center gap-2 text-[#0D1B2A] font-bold text-xs uppercase tracking-widest group-hover:text-[#C9A96E] transition-colors">
                    {p.label} <ArrowRight size={16} className="shrink-0" />
                  </div>
                </div>
              </Link>
            ))}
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
              {h.whyTag}
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black font-outfit tracking-tighter text-[#0D1B2A]">
              {steps.h}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {find(steps, "ol").map(splitItem).map((item, idx) => {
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
                  <div className="absolute top-0 end-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Icon size={120} className="text-[#0D1B2A]" />
                  </div>
                  {/* Number badge */}
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center shrink-0 group-hover:bg-[#C9A96E]/20 transition-colors">
                      <Icon className="text-[#C9A96E]" size={28} />
                    </div>
                    <div>
                      <span className="text-[#C9A96E] text-[9px] font-black uppercase tracking-[0.3em] mb-1 block">0{idx + 1}</span>
                      <h3 className="text-xl font-black font-outfit text-[#0D1B2A] uppercase tracking-tight">{item.title}</h3>
                    </div>
                  </div>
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
              {find(steps, "btn")}
            </Link>
            <Link
              href="/doctors"
              className="px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 bg-black/5 border border-gray-200 text-[#0D1B2A] hover:bg-white hover:text-black"
            >
              {t.nav.doctors}
            </Link>
          </div>
        </div>
      </section>

      <Sections items={[{ ...support, blocks: support.blocks.filter((b) => !b.btn).concat({ btn: find(support, "btn") }) }, cost]} start="gray" href="/medical-tourism/patient-journey" />

      {/* Before / After Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-24"
          >
            <span className="text-[#C9A96E] text-xs font-black uppercase tracking-[0.4em] mb-4 block">{h.workTag}</span>
            <h2 className="text-4xl md:text-6xl font-black font-outfit tracking-tighter text-[#0D1B2A]">{h.workTitle}</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <FadeIn direction="left">
              <div className="p-4 bg-gray-100 rounded-[2rem] border border-gray-200 shadow-3xl">
                <BeforeAfterSlider
                  beforeImage="/compare2.webp?v=gmedix"
                  afterImage="/compare1.webp?v=gmedix"
                  labels={t.beforeAfter}
                />
              </div>
            </FadeIn>
            <FadeIn direction="right">
              <div className="p-4 bg-gray-100 rounded-[2rem] border border-gray-200 shadow-3xl">
                <BeforeAfterSlider
                  beforeImage="/compare3.webp?v=gmedix"
                  afterImage="/compare4.webp?v=gmedix"
                  labels={t.beforeAfter}
                />
              </div>
            </FadeIn>
          </div>

          <div className="mt-16">
            <Link href="/results" className="text-[#0D1B2A]/40 hover:text-[#C9A96E] font-bold text-xs uppercase tracking-[0.3em] transition-colors">
              {t.nav.results} <ArrowRight size={14} className="inline" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section — excerpts from public Google reviews, texts in content/*.json (/results) */}
      <section className="py-32 bg-white border-t border-gray-100 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#C9A96E]/5 rounded-full blur-[100px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[#C9A96E] text-xs font-black uppercase tracking-[0.4em] mb-4 block"
            >
              {h.storiesTag}
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black font-outfit tracking-tighter text-[#0D1B2A] rtl:leading-snug">{stories.h}</h2>
            <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-base leading-relaxed">{paragraphs(stories)[0]}</p>
          </div>
          <ReviewCards section={reviews} />
        </div>
      </section>

      {/* Clinical FAQ Preview */}
      <section className="py-32 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-4xl font-black font-outfit mb-4">{faq.h}</h2>
          </div>

          <FAQAccordion items={find(faq, "faq")} />

          <div className="mt-12 text-center">
            <Link href="/faq" className="inline-block px-8 py-4 rounded-xl bg-[#C9A96E] text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#B89A60] hover:scale-105 transition-all shadow-lg shadow-[#C9A96E]/20">
              {h.faqAll}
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
            <span className="text-[#C9A96E] text-xs font-black uppercase tracking-[0.4em] mb-6 block">{h.ctaTag}</span>
            <h2 className="text-4xl md:text-6xl font-black font-outfit text-[#0D1B2A] mb-8 tracking-tighter leading-[1.05] rtl:leading-snug">
              {cta.title}
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto mb-12">
              {cta.text.join(" ")}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/consultation"
                className="group px-12 py-5 bg-[#C9A96E] text-white rounded-full font-black uppercase tracking-[0.15em] text-sm shadow-2xl shadow-[#C9A96E]/20 hover:shadow-[#C9A96E]/40 hover:scale-105 transition-all duration-300 flex items-center gap-3"
              >
                {cta.button} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href={t.phone.whatsapp}
                className="px-10 py-5 rounded-full border border-gray-300 text-[#0D1B2A] font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all duration-300"
              >
                {ctaWhatsApp}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
