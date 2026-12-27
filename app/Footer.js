"use client";

import Link from "./LocaleLink";
import Image from "next/image";
import { useLanguage } from "./LanguageContext";
import { Phone, Mail } from "lucide-react";

export default function Footer() {
  const { t, articlePaths } = useLanguage();

  const l = t.footer;

  return (
    <footer className="bg-white border-t border-gray-200 pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[#C9A96E]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-8 group">
              <Image src="/gmedix-logo.png" alt="GMedix" width={200} height={200} className="w-auto h-16 md:h-20 object-contain" />
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              {l.desc}
            </p>
            <div className="flex items-center gap-4">
              <a href="https://instagram.com/gravity.med" aria-label="Instagram" className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center text-gray-500 hover:bg-[#C9A96E] hover:text-[#0D1B2A] transition-all shadow-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://www.facebook.com/share/1ALSzwfQ5R/" aria-label="Facebook" className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center text-gray-500 hover:bg-[#C9A96E] hover:text-[#0D1B2A] transition-all shadow-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>
          
          {/* Navigation Column */}
          <div>
            <h4 className="text-[#0D1B2A] font-black text-xs uppercase tracking-[0.3em] mb-8">{l.nav}</h4>
            <ul className="space-y-4">
              <li><Link href="/services" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.nav.services}</Link></li>
              <li><Link href="/services/dental-implants" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.nav.implants}</Link></li>
              <li><Link href="/medical-tourism" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.nav.tourism}</Link></li>
              <li><Link href="/results" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.nav.results}</Link></li>
              <li><Link href="/about" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.nav.about}</Link></li>
              <li><Link href="/guarantee" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.navSubmenu.tourism.guarantee}</Link></li>
              <li><Link href="/patient-rights" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.navSubmenu.tourism.rights}</Link></li>
              <li><Link href="/faq" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.footer.faq}</Link></li>
              {articlePaths.length > 0 && <li><Link href="/blog" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.blog}</Link></li>}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-[#0D1B2A] font-black text-xs uppercase tracking-[0.3em] mb-8">{l.legal}</h4>
            <ul className="space-y-4">
              <li><Link href="/legal/privacy-policy" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.legal.privacy}</Link></li>
              <li><Link href="/legal/terms-and-conditions" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.legal.terms}</Link></li>
              <li><Link href="/legal/medical-disclaimer" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.legal.disclaimer}</Link></li>
              <li><Link href="/legal/cookie-policy" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.legal.cookies}</Link></li>
              <li><Link href="/legal/company-details" className="text-gray-500 hover:text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.2em] transition-colors">{t.legal.company}</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-[#0D1B2A] font-black text-xs uppercase tracking-[0.3em] mb-8">{l.help}</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-black/5 text-[#C9A96E]">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest block mb-1">WhatsApp</span>
                  <a href={t.phone.tel} dir="ltr" className="text-[#0D1B2A] font-bold hover:text-[#C9A96E] transition-colors">{t.phone.display}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-black/5 text-[#C9A96E]">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest block mb-1">{t.form.email}</span>
                  <a href="mailto:patientcare@gmedix.online" className="text-[#0D1B2A] font-bold hover:text-[#C9A96E] transition-colors break-words">patientcare@<wbr />gmedix.online</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-8 border-t border-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-widest">
          <p>{l.rights}</p>
          <div className="flex gap-8">
            <Link href="/legal/privacy-policy" className="hover:text-[#0D1B2A] transition-colors">{t.legal.privacy}</Link>
            <Link href="/legal/terms-and-conditions" className="hover:text-[#0D1B2A] transition-colors">{t.legal.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
