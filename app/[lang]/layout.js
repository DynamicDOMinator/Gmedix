import "../globals.css";
import { notFound } from "next/navigation";
import { LanguageProvider } from "../LanguageContext";
import { LOCALES, SITE_URL, isRtl } from "../i18n";
import { getUi } from "../content";
import { articlePaths } from "../blog";
import Navbar from "../Navbar";
import Footer from "../Footer";
import WhatsAppButton from "../WhatsAppButton";
import MobileStickyBar from "../MobileStickyBar";

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Gmedix",
  legalName: "GRAVİTY İVORY LUMO GMEDİX SAĞLIK TURİZMİ LİMİTED ŞİRKETİ",
  url: SITE_URL,
  logo: `${SITE_URL}/gmedix-logo.png`,
  email: "patientcare@gmedix.online",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mahmutbey Mah., Taşocağı Yolu Cad., B Blok, Ağaoğlu My Office No: 3, İç Kapı No: 348",
    addressLocality: "Bağcılar",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
  contactPoint: [
    { "@type": "ContactPoint", contactType: "customer service", telephone: "+905498728022", availableLanguage: ["en", "ar"] },
    { "@type": "ContactPoint", contactType: "customer service", telephone: "+905498728024", availableLanguage: ["de", "en", "ar"] },
    { "@type": "ContactPoint", contactType: "customer service", telephone: "+905498728012", availableLanguage: ["ru", "ar", "en"] },
  ],
};

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!LOCALES.includes(lang)) notFound();

  return (
    <html lang={lang} dir={isRtl(lang) ? "rtl" : "ltr"} className="scroll-smooth bg-gray-50 overflow-x-hidden" style={{ colorScheme: 'light' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        {lang === "ar" && (
          <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </head>
      <body className={`antialiased bg-gray-50 text-[#0D1B2A] font-inter flex flex-col min-h-screen pb-20 lg:pb-0 overflow-x-hidden`}>
        <LanguageProvider lang={lang} t={getUi(lang)} articlePaths={articlePaths}>
          <Navbar />
          <main className="flex-grow ">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <MobileStickyBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
