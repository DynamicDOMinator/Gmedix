"use client";

import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import { Shield, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function MedicalDisclaimerPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-white min-h-screen pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
          <ArrowLeft size={14} /> Back to Home
        </Link>
        
        <div className="bg-gray-100 rounded-[3rem] p-12 md:p-20 border border-gray-100 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center mb-12">
            <Shield className="text-[#C9A96E]" size={32} />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase">Medical <span className="text-[#0D1B2A]/30 italic">Disclaimer</span></h1>
          
          <div className="prose prose-invert max-w-none space-y-8 text-gray-500 leading-relaxed">
            <section>
              <h2 className="text-[#0D1B2A] font-bold text-xl mb-4 uppercase tracking-tight">No Fixed Diagnosis</h2>
              <p>{t.legal.disclaimers.medical}</p>
            </section>
            
            <section>
              <h2 className="text-[#0D1B2A] font-bold text-xl mb-4 uppercase tracking-tight">Emergency Protocol</h2>
              <p>{t.legal.disclaimers.emergency}</p>
            </section>

            <section>
              <h2 className="text-[#0D1B2A] font-bold text-xl mb-4 uppercase tracking-tight">Clinical Transparency</h2>
              <p>
                GMedix functions as a medical tourism facilitator. While we partner with licensed clinical specialists and board-certified dental surgeons in Turkey, the final clinical responsibility rests with the treating physician.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
