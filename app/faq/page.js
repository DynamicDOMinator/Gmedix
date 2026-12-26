"use client";

import { useLanguage } from "../LanguageContext";
import { motion } from "framer-motion";
import { ArrowLeft, HelpCircle } from "lucide-react";
import Link from "next/link";
import FAQAccordion from "../FAQAccordion";
import FadeIn from "../FadeIn";

export default function FAQPage() {
  const { t } = useLanguage();
  const faqItems = t.faq.items;

  return (
    <div className="bg-white min-h-screen pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
          <ArrowLeft size={14} /> Back to Home
        </Link>
        
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            Clinical & Travel Support
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase"
          >
            Common <span className="text-[#0D1B2A]/30 italic">Questions</span>
          </motion.h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Everything you need to know about your dental journey in Istanbul.
          </p>
        </div>

        <FadeIn>
           <FAQAccordion items={faqItems} />
        </FadeIn>

        <div className="mt-24 p-12 bg-gray-100 rounded-[3rem] border border-gray-100 text-center">
           <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4 uppercase tracking-tight">Still have questions?</h3>
           <p className="text-gray-500 mb-8">Our international patient coordinators are available 24/7.</p>
           <div className="flex flex-wrap justify-center gap-6">
              <Link href="/contact" className="px-10 py-5 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-[#C9A96E]/20">
                 Contact Us
              </Link>
              <a href="https://wa.me/905498728012" className="px-10 py-5 bg-black/5 border border-gray-200 text-[#0D1B2A] rounded-2xl font-black uppercase tracking-widest text-[10px]">
                 WhatsApp Support
              </a>
           </div>
        </div>
      </div>
    </div>
  );
}
