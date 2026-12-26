import "./globals.css";
import { LanguageProvider } from "./LanguageContext";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import MobileStickyBar from "./MobileStickyBar";

export const metadata = {
  title: "Dental Care You Can Trust | GMedix Istanbul",
  description: "Restore your oral health with expert dental implants, veneers, and full-mouth rehabilitation in Istanbul. Coordinated support for international patients.",
  keywords: "dental clinic istanbul, dental treatment abroad, dental tourism turkey, dental implants istanbul, full mouth implants turkey",
  icons: {
    icon: '/logo2.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth bg-gray-50 overflow-x-hidden" style={{ colorScheme: 'light' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className={`antialiased bg-gray-50 text-[#0D1B2A] font-inter flex flex-col min-h-screen pb-20 lg:pb-0 overflow-x-hidden`}>
        <LanguageProvider>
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
