"use client";

import Link from "./LocaleLink";
import { Phone, MessageCircle, Calendar, Upload, Star } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function MobileStickyBar() {
  const { t } = useLanguage();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white/90 backdrop-blur-xl border-t border-gray-200 px-4 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      <div className="flex justify-between items-center max-w-md mx-auto">
        <a 
          href={t.phone.tel} 
          className="flex flex-col items-center gap-1 group"
        >
          <div className="p-2 rounded-full bg-black/5 group-hover:bg-[#C9A96E]/20 transition-colors">
            <Phone size={20} className="text-[#0D1B2A] group-hover:text-[#C9A96E]" />
          </div>
          <span className="text-[10px] font-bold text-gray-500 group-hover:text-[#0D1B2A] uppercase tracking-widest">{t.bar.call}</span>
        </a>

        <a 
          href={t.phone.whatsapp} 
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 group"
        >
          <div className="p-2 rounded-full bg-black/5 group-hover:bg-[#25D366]/20 transition-colors">
            <MessageCircle size={20} className="text-[#0D1B2A] group-hover:text-[#25D366]" />
          </div>
          <span className="text-[10px] font-bold text-gray-500 group-hover:text-[#0D1B2A] uppercase tracking-widest">WhatsApp</span>
        </a>

        <Link 
          href="/consultation"
          className="flex flex-col items-center gap-1 group -translate-y-6"
        >
          <div className="p-4 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#d4b97f] shadow-2xl shadow-[#C9A96E]/50">
            <Calendar size={24} className="text-[#0D1B2A]" />
          </div>
          <span className="text-[10px] font-black text-[#0D1B2A] uppercase tracking-widest bg-[#C9A96E] px-2 py-0.5 rounded-full">{t.bar.book}</span>
        </Link>

        <Link 
          href="/upload-photos-or-xray"
          className="flex flex-col items-center gap-1 group"
        >
          <div className="p-2 rounded-full bg-black/5 group-hover:bg-[#C9A96E]/20 transition-colors">
            <Upload size={20} className="text-[#0D1B2A] group-hover:text-[#C9A96E]" />
          </div>
          <span className="text-[10px] font-bold text-gray-500 group-hover:text-[#0D1B2A] uppercase tracking-widest">{t.bar.upload}</span>
        </Link>

        <Link 
          href="/results"
          className="flex flex-col items-center gap-1 group"
        >
          <div className="p-2 rounded-full bg-black/5 group-hover:bg-[#C9A96E]/20 transition-colors">
            <Star size={20} className="text-[#0D1B2A] group-hover:text-[#C9A96E]" />
          </div>
          <span className="text-[10px] font-bold text-gray-500 group-hover:text-[#0D1B2A] uppercase tracking-widest">{t.bar.results}</span>
        </Link>
      </div>
    </div>
  );
}
