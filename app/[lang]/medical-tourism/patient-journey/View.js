"use client";

import { useLanguage } from "../../../LanguageContext";
import { motion, useInView } from "framer-motion";
import Link from "../../../LocaleLink";
import Sections, { Blocks, PageTitle, References, closing } from "../../../Sections";
import { useState, useRef } from "react";
import { ArrowLeft, MessageCircle, Search, CheckSquare, Plane, Heart, Smile, Plus, Minus, ArrowRight } from "lucide-react";

const stepIcons = [MessageCircle, Search, CheckSquare, Plane, Heart, Smile];

// Animated connecting line between steps
function StepConnector({ index, total }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  if (index >= total - 1) return null;

  return (
    <div ref={ref} className="relative flex justify-center" style={{ height: "56px" }}>
      {/* Track (grey) */}
      <div className="absolute top-0 w-[2px] h-full bg-white/8 rounded-full" />
      {/* Animated fill (gold) */}
      <motion.div
        className="absolute top-0 w-[2px] rounded-full origin-top"
        style={{ background: "linear-gradient(to bottom, #C9A96E, #C9A96E88)" }}
        initial={{ scaleY: 0 }}
        animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      >
        {/* Glowing dot travelling down the line */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#C9A96E] shadow-[0_0_12px_#C9A96E]"
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: [0, 1, 0], scale: [0, 1.2, 0.8, 0] } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
        />
      </motion.div>
    </div>
  );
}

export default function PatientJourneyPage({ c }) {
  const { t } = useLanguage();
  const [openStep, setOpenStep] = useState(0);

  // Sections that start with "1. ", "2. " ... are the steps of the timeline.
  const isStep = (s) => /^\d+\. /.test(s.h);
  const steps = c.sections.filter(isStep).map((s) => ({ title: s.h.replace(/^\d+\. /, ""), blocks: s.blocks }));
  const others = c.sections.filter((s) => !isStep(s));
  const lastSection = others.at(-1);
  const end = closing(lastSection);

  return (
    <div className="bg-white min-h-screen pb-32 pt-20">

      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#C9A96E]/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Link
            href="/medical-tourism"
            className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors"
          >
            <ArrowLeft size={14} />
            {t.backTourism}
          </Link>

          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {c.name}
          </motion.span>

          <PageTitle text={c.h1} />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            {c.lead[0].p}
          </motion.p>
        </div>
      </section>

      {/* Timeline Steps */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {steps.map((step, idx) => {
          const Icon = stepIcons[idx % stepIcons.length];
          const isOpen = openStep === idx;
          const isLast = idx === steps.length - 1;

          return (
            <div key={idx}>
              {/* Step Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <div
                  className={`rounded-3xl border transition-all duration-400 overflow-hidden cursor-pointer ${
                    isOpen
                      ? "border-[#C9A96E]/50 bg-gray-100"
                      : "border-white/6 bg-gray-100/60 hover:border-[#C9A96E]/25 hover:bg-gray-100"
                  }`}
                  onClick={() => setOpenStep(isOpen ? null : idx)}
                >
                  {/* Step Header */}
                  <div className="flex items-center gap-5 p-6 md:p-7">
                    
                    {/* Step number circle */}
                    <div className="relative shrink-0">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "bg-[#C9A96E] shadow-lg shadow-[#C9A96E]/30"
                            : "bg-black/5 border border-gray-200"
                        }`}
                      >
                        <Icon
                          size={22}
                          className={isOpen ? "text-[#0D1B2A]" : "text-gray-500"}
                        />
                      </div>
                      {/* Step number badge */}
                      <div
                        className={`absolute -top-2 -end-2 w-5 h-5 rounded-full text-[9px] font-black flex items-center justify-center transition-all duration-300 ${
                          isOpen ? "bg-white text-[#C9A96E] border border-[#C9A96E]/40" : "bg-[#C9A96E]/15 text-[#C9A96E] border border-[#C9A96E]/20"
                        }`}
                      >
                        {idx + 1}
                      </div>
                    </div>

                    {/* Label + Title */}
                    <div className="flex-1 min-w-0">
                      <span
                        className={`text-[9px] font-black uppercase tracking-[0.4em] block mb-0.5 transition-colors ${
                          isOpen ? "text-[#C9A96E]" : "text-gray-500"
                        }`}
                      >
                        {t.step} {idx + 1}
                      </span>
                      <h2 className="text-lg md:text-xl font-black font-outfit text-[#0D1B2A] tracking-tight">
                        {step.title}
                      </h2>
                    </div>

                    {/* Toggle button */}
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-[#C9A96E] text-white shadow-lg shadow-[#C9A96E]/25"
                          : "bg-black/5 border border-gray-200 text-gray-500 hover:border-[#C9A96E]/30 hover:text-[#C9A96E]"
                      }`}
                    >
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </div>
                  </div>

                  {/* Expandable body */}
                  {/* The text always stays in the page, so that search engines can read it. */}
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                  >
                    <div className="px-6 md:px-7 pb-7 pt-0">
                      {/* Decorative divider */}
                      <div className="ms-0 md:ms-[4.75rem] border-t border-[#C9A96E]/15 pt-5">
                        <Blocks blocks={step.blocks} small textClass="text-gray-600" />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Animated connector line */}
              {!isLast && <StepConnector index={idx} total={steps.length} />}
            </div>
          );
        })}
      </section>

      <div className="mt-16">
        <Sections items={others.map((s) => (s === lastSection ? { ...s, blocks: s.blocks.filter((b) => b.ul) } : s))} start="gray" />
      </div>

      {/* CTA */}
      <div className="mt-16 text-center px-4">
        <Link
          href="/consultation"
          className="group inline-flex items-center gap-3 px-12 py-5 bg-[#C9A96E] text-white rounded-full font-black uppercase tracking-widest shadow-2xl shadow-[#C9A96E]/20 hover:shadow-[#C9A96E]/40 hover:scale-105 transition-all text-sm"
        >
          {end.button}
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
      <References refs={end.refs} />
    </div>
  );
}
