"use client";

import { useLanguage } from "../../../LanguageContext";
import { motion } from "framer-motion";
import Link from "../../../LocaleLink";
import Sections, { PageTitle, References, Rich, closing, find, has, paragraphs } from "../../../Sections";
import { ArrowLeft, CreditCard, ShieldCheck, PieChart } from "lucide-react";
import FadeIn from "../../../FadeIn";

export default function PricingPage({ c }) {
  const { t } = useLanguage();
  // The three cards: clear costs, payment, insurance (two sections after payment).
  const clarity = c.sections[0];
  const paymentAt = c.sections.findLastIndex((s) => has(s, "ul"));
  const payment = c.sections[paymentAt];
  const insurance = c.sections[paymentAt + 2];
  const rest = c.sections.slice(1, -1).filter((s) => s !== payment && s !== insurance);
  const end = closing(c.sections.at(-1));

  return (
    <div className="bg-white min-h-screen pb-32 pt-20">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#C9A96E]/5 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Link href="/medical-tourism" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
            <ArrowLeft size={14} /> {t.backTourism}
          </Link>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {c.name}
          </motion.span>
          <PageTitle text={c.h1} />
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {c.lead[0].p}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Transparency Card */}
          <FadeIn>
            <div className="bg-gray-100 rounded-[3rem] p-8 md:p-10 border border-gray-100 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-8 text-[#C9A96E]">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-6 tracking-tight">
                {clarity.h}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                <Rich text={paragraphs(clarity).join(" ")} />
              </p>
            </div>
          </FadeIn>

          {/* Payment Card */}
          <FadeIn delay={0.1}>
            <div className="bg-gray-100 rounded-[3rem] p-8 md:p-10 border border-gray-100 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-8 text-[#C9A96E]">
                <CreditCard size={32} />
              </div>
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-6 tracking-tight">
                {payment.h}
              </h3>
              <ul className="space-y-4 mb-8 flex-grow">
                {find(payment, "ul").map((item, idx) => (
                  <li key={idx} className="text-gray-500 text-sm flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#C9A96E] shrink-0 mt-2"></div> <span><Rich text={item} /></span></li>
                ))}
              </ul>
              {paragraphs(payment).map((p, idx) => <p key={idx} className="text-gray-500 text-sm leading-relaxed"><Rich text={p} /></p>)}
            </div>
          </FadeIn>

          {/* Insurance Card */}
          <FadeIn delay={0.2}>
            <div className="bg-gray-100 rounded-[3rem] p-8 md:p-10 border border-gray-100 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center mb-8 text-[#C9A96E]">
                <PieChart size={32} />
              </div>
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-6 tracking-tight">
                {insurance.h}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                <Rich text={paragraphs(insurance).join(" ")} />
              </p>
              <Link href={t.phone.whatsapp} className="inline-flex text-[#C9A96E] font-black text-[10px] uppercase tracking-widest hover:gap-4 transition-all">
                {t.whatsappUs}
              </Link>
            </div>
          </FadeIn>

        </div>
      </section>

      <div className="mt-24">
        <Sections items={rest} start="gray" />
      </div>

      {/* CTA */}
      <div className="mt-24 text-center px-4">
        <h2 className="text-3xl md:text-4xl font-black font-outfit text-[#0D1B2A] mb-6 text-balance">{end.title}</h2>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">{end.text.join(" ")}</p>
        <Link href="/consultation" className="inline-flex px-12 py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">
          {end.button}
        </Link>
      </div>
      <References refs={end.refs} />
    </div>
  );
}
