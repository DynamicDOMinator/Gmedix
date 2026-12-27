"use client";

import Link from "./LocaleLink";
import { usePathname } from "next/navigation";
import { LOCALES, localePath, stripLocale } from "./i18n";
import { useState, useEffect } from "react";
import { useLanguage } from "./LanguageContext";
import Image from "next/image";
import { ChevronDown, Menu, X, Phone, Upload } from "lucide-react";

export default function Navbar() {
  const { lang, t, articlePaths } = useLanguage();
  const pathname = usePathname();
  const route = stripLocale(pathname);
  // Articles have a different address in each language; other pages only change the prefix.
  const article = articlePaths.find((a) => stripLocale(decodeURI(a[lang])) === decodeURI(route));
  const pathIn = (l) => article?.[l] ?? localePath(route, l);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMobileSection, setOpenMobileSection] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const ns = t.navSubmenu;

  const navLinks = [
    { name: t.nav.home, href: "/" },
    {
      name: t.nav.services,
      href: "/services",
      submenu: [
        { name: ns.services.general, href: "/services/general-dentistry" },
        { name: ns.services.cosmetic, href: "/services/cosmetic-dentistry" },
        { name: ns.services.orthodontics, href: "/services/orthodontics" },
        { name: ns.services.endodontics, href: "/services/endodontics" },
        { name: ns.services.periodontics, href: "/services/periodontics" },
        { name: ns.services.oral_surgery, href: "/services/oral-surgery" },
        { name: ns.services.pediatric, href: "/services/pediatric-dentistry" },
        { name: ns.services.emergency, href: "/services/emergency-dentistry" },
        { name: ns.services.veneers, href: "/veneers" },
        { name: ns.services.crowns, href: "/zirconia-crowns" },
      ]
    },
    {
      name: t.nav.implants,
      href: "/services/dental-implants",
      submenu: [
        { name: ns.implants.single, href: "/services/dental-implants" },
        { name: ns.implants.allOn4, href: "/services/dental-implants/all-on-4-all-on-6" },
        { name: ns.implants.zygoma, href: "/services/dental-implants/zygomatic-implants" },
        { name: ns.implants.types, href: "/services/dental-implants/types-and-materials" },
        { name: ns.implants.aftercare, href: "/services/dental-implants/aftercare-and-eligibility" },
      ]
    },
    {
      name: t.nav.tourism,
      href: "/medical-tourism",
      submenu: [
        { name: ns.tourism.packages, href: "/medical-tourism/packages" },
        { name: ns.tourism.travel, href: "/medical-tourism/travel-and-visa" },
        { name: ns.tourism.journey, href: "/medical-tourism/patient-journey" },
        { name: ns.tourism.pricing, href: "/medical-tourism/pricing-financing-and-insurance" },
        { name: ns.tourism.guarantee, href: "/guarantee" },
        { name: ns.tourism.rights, href: "/patient-rights" },
      ]
    },
    { name: t.nav.results, href: "/results" },
    { name: t.nav.about, href: "/about" },
    { name: t.nav.doctors, href: "/doctors" },
    ...(articlePaths.length > 0 ? [{ name: t.blog, href: "/blog" }] : []),
    { name: t.nav.contact, href: "/contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-200"
            : "bg-white"
        }`}
      >
        {/* Top bar */}
        {!isScrolled && (
          <div className="hidden lg:block border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-1.5 text-[10px] uppercase tracking-widest font-bold text-gray-500">
              <a href={t.phone.tel} className="flex items-center gap-2 hover:text-[#0D1B2A] transition-colors">
                <Phone size={11} className="text-[#C9A96E]" /> <span dir="ltr">{t.phone.display}</span>
              </a>
              <div className="flex items-center gap-4">
                {LOCALES.map((l, i) => (
                  <span key={l} className="flex items-center gap-4">
                    {i > 0 && <span className="text-gray-300">|</span>}
                    <a
                      href={pathIn(l)}
                      hrefLang={l}
                      lang={l}
                      className={`transition-colors hover:text-[#0D1B2A] ${lang === l ? 'text-[#C9A96E]' : ''}`}
                    >
                      {l.toUpperCase()}
                    </a>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Main bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0 transition-all" onClick={() => setIsMobileMenuOpen(false)}>
              <Image
                src="/gmedix-logo.png"
                alt="GMedix"
                width={150}
                height={150}
                className="transition-all duration-300 w-auto h-11 lg:h-12 object-contain"
                priority
              />
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 px-2 xl:px-2.5 py-2 text-[11px] font-bold uppercase tracking-normal xl:tracking-wider text-gray-600 hover:text-[#0D1B2A] transition-colors whitespace-nowrap"
                  >
                    {link.name}
                    {link.submenu && (
                      <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-200 shrink-0" />
                    )}
                  </Link>

                  {link.submenu && (
                    <div className="absolute start-0 top-full pt-2 opacity-0 translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                      <div className="bg-white border border-gray-100 rounded-xl shadow-xl shadow-black/10 py-2 min-w-[200px]">
                        {link.submenu.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-5 py-2.5 text-xs font-semibold text-gray-600 hover:text-[#0D1B2A] hover:bg-gray-50 transition-all whitespace-nowrap"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <Link
                href="/upload-photos-or-xray"
                className="hidden xl:flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 text-gray-600 text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 hover:text-[#0D1B2A] transition-all duration-200"
              >
                <Upload size={11} /> {t.nav.upload}
              </Link>
              <Link
                href="/consultation"
                className="px-5 py-2.5 rounded-full bg-[#C9A96E] text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#C9A96E]/25 hover:shadow-[#C9A96E]/50 hover:scale-105 transition-all duration-200"
              >
                {t.nav.book}
              </Link>
            </div>

            {/* Hamburger */}
            <button
              className="lg:hidden p-2 text-[#0D1B2A] hover:bg-gray-100 rounded-lg transition-all"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-[90] lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[90vw] bg-white z-[100] shadow-2xl transition-transform duration-300 lg:hidden flex flex-col ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100 shrink-0">
          <Image src="/gmedix-logo.png" alt="GMedix" width={150} height={150} className="w-auto h-11 object-contain" />
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-[#0D1B2A] hover:bg-gray-100 rounded-lg">
            <X size={24} />
          </button>
        </div>

        {/* Scrollable nav content */}
        <div className="flex-1 overflow-y-auto py-4">
          {navLinks.map((link) => (
            <div key={link.href} className="border-b border-gray-50">
              {link.submenu ? (
                <>
                  <button
                    onClick={() => setOpenMobileSection(openMobileSection === link.href ? null : link.href)}
                    className="w-full flex items-center justify-between px-5 py-3.5 text-sm font-black text-[#0D1B2A] uppercase tracking-wider text-start"
                  >
                    {link.name}
                    <ChevronDown
                      size={16}
                      className={`text-[#C9A96E] transition-transform duration-200 ${openMobileSection === link.href ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openMobileSection === link.href && (
                    <div className="bg-gray-50 pb-2">
                      {link.submenu.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block px-8 py-2.5 text-xs font-bold text-gray-500 hover:text-[#0D1B2A] hover:bg-gray-100 uppercase tracking-widest transition-all"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-5 py-3.5 text-sm font-black text-[#0D1B2A] uppercase tracking-wider hover:text-[#C9A96E] transition-colors"
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Drawer footer */}
        <div className="shrink-0 p-5 space-y-3 border-t border-gray-100">
          <Link
            href="/consultation"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block w-full py-3.5 text-center rounded-xl bg-[#C9A96E] text-white font-black uppercase tracking-widest text-xs shadow-lg shadow-[#C9A96E]/30"
          >
            {t.nav.book}
          </Link>
          <Link
            href="/upload-photos-or-xray"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block w-full py-3 text-center rounded-xl border border-gray-200 text-[#0D1B2A] font-black uppercase tracking-widest text-xs hover:bg-gray-50 transition-all"
          >
            {t.nav.upload}
          </Link>
          <div className="flex justify-center gap-4 pt-2">
            {LOCALES.map(l => (
              <a
                key={l}
                href={pathIn(l)}
                hrefLang={l}
                lang={l}
                className={`text-xs font-black uppercase tracking-widest transition-colors ${lang === l ? 'text-[#C9A96E]' : 'text-gray-500 hover:text-[#0D1B2A]'}`}
              >
                {l.toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
