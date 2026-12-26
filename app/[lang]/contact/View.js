"use client";

import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Clock, ArrowRight } from "lucide-react";
import Link from "../../LocaleLink";
import { PageTitle, Rich, find } from "../../Sections";
import FadeIn from "../../FadeIn";

export default function ContactPage({ c }) {
  const { t } = useLanguage();
  const ct = t.contact;
  // content: intro, table of people, list (e-mail, hours, office, clinic), emergency note
  const lead = { blocks: c.lead };
  const [intro, emergency] = c.lead.filter((b) => b.p).map((b) => b.p);
  const people = find(lead, "table").slice(1);
  const [email, hours, office, clinic] = find(lead, "ul");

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
            {c.name}
          </motion.span>
          <PageTitle text={c.h1} />
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {intro}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Contact Methods */}
          <div className="space-y-8">
            <FadeIn delay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {people.map(([name, languages, phone], idx) => (
                  <div key={phone} className={`bg-gray-100 p-8 rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/30 transition-all group ${idx === people.length - 1 && people.length % 2 ? "md:col-span-2" : ""}`}>
                    <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center mb-6 group-hover:bg-[#C9A96E]/10 transition-colors">
                      <Phone className="text-[#C9A96E]" size={24} />
                    </div>
                    <h2 className="text-[#0D1B2A] font-black text-lg mb-1">{name}</h2>
                    <p className="text-gray-500 text-sm mb-4">{languages}</p>
                    <a href={`tel:${phone.replace(/ /g, "")}`} dir="ltr" className="block w-fit text-[#0D1B2A] font-bold hover:text-[#C9A96E] transition-colors mb-4">{phone}</a>
                    <a href={`https://wa.me/${phone.replace(/[ +]/g, "")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#C9A96E] font-black uppercase tracking-widest text-[10px] hover:gap-4 transition-all">
                      <MessageCircle size={14} /> WhatsApp <ArrowRight size={14} />
                    </a>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
               <div className="bg-gray-100 rounded-[3rem] border border-gray-100 p-10 space-y-6">
                 <MapPin className="text-[#C9A96E]" size={48} />
                 <p className="text-gray-500 leading-relaxed"><Rich text={office} /></p>
                 <p className="text-gray-500 leading-relaxed"><Rich text={clinic} /></p>
               </div>
            </FadeIn>
          </div>

          {/* Booking Card */}
          <div className="space-y-8">
            <FadeIn delay={0.3}>
              <div className="bg-gradient-to-br from-[#C9A96E] to-[#d4b97f] rounded-[3rem] p-12 text-[#0D1B2A] shadow-2xl shadow-[#C9A96E]/20">
                 <h3 className="text-3xl font-black font-outfit mb-6 tracking-tighter">{ct.readyTitle}</h3>
                 <p className="text-[#0D1B2A]/80 mb-10 leading-relaxed">
                   {ct.readyText}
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
                <h2 className="text-[#0D1B2A] font-black uppercase tracking-widest text-[10px] mb-6">{ct.support}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8"><Rich text={emergency} /></p>
                <div className="space-y-4">
                  {[[Mail, email], [Clock, hours]].map(([Icon, text]) => (
                    <div key={text} className="flex items-start gap-4 text-gray-600">
                      <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center text-[#C9A96E] shrink-0">
                        <Icon size={18} />
                      </div>
                      <span className="text-sm leading-relaxed"><Rich text={text} /></span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </section>
    </div>
  );
}
