import os

content_terms = '''"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../../../LanguageContext";

const content = {
  en: {
    back: "Back to Home",
    title1: "Terms &",
    title2: "Conditions",
    s1Title: "Scope of Services",
    s1Desc: "GMedix provides coordination and facilitation services for medical tourism. We are not a medical provider ourselves, but a partner that connects you with licensed clinical specialists.",
    s2Title: "Booking & Deposits",
    s2Desc: "Bookings are confirmed upon clinical review and, where applicable, the payment of a coordination deposit. Specific cancellation policies apply to hotel and transfer bookings.",
    s3Title: "Liability",
    s3Desc: "Clinical liability rests solely with the treating dental clinic and its medical staff. GMedix is responsible for the quality of coordination and logistical support."
  },
  ar: {
    back: "العودة للرئيسية",
    title1: "الشروط",
    title2: "والأحكام",
    s1Title: "نطاق الخدمات",
    s1Desc: "توفر GMedix خدمات التنسيق والتسهيل للسياحة العلاجية. نحن لسنا مقدم خدمة طبية بأنفسنا، بل شريك يربطك بأخصائيين سريريين مرخصين.",
    s2Title: "الحجز والعربون",
    s2Desc: "يتم تأكيد الحجوزات بعد المراجعة السريرية، وعند الاقتضاء، دفع عربون التنسيق. تطبق سياسات إلغاء محددة على حجوزات الفنادق والتنقلات.",
    s3Title: "المسؤولية",
    s3Desc: "تقع المسؤولية السريرية بالكامل على عيادة طب الأسنان المعالجة وطاقمها الطبي. GMedix مسؤولة عن جودة التنسيق والدعم اللوجستي."
  },
  ru: {
    back: "Вернуться на главную",
    title1: "Условия",
    title2: "и положения",
    s1Title: "Объем услуг",
    s1Desc: "GMedix предоставляет услуги по координации и содействию медицинскому туризму. Мы не являемся медицинским учреждением, а партнером, связывающим вас с лицензированными специалистами.",
    s2Title: "Бронирование и депозиты",
    s2Desc: "Бронирование подтверждается после клинического обзора и, при необходимости, оплаты депозита. Применяются особые правила отмены для отелей и трансферов.",
    s3Title: "Ответственность",
    s3Desc: "Клиническая ответственность лежит исключительно на лечащей стоматологической клинике. GMedix несет ответственность за качество координации."
  },
  de: {
    back: "Zurück zur Startseite",
    title1: "Allgemeine",
    title2: "Geschäftsbedingungen",
    s1Title: "Leistungsumfang",
    s1Desc: "GMedix bietet Koordinationsdienste für den Medizintourismus. Wir sind selbst kein medizinischer Anbieter, sondern verbinden Sie mit lizenzierten Spezialisten.",
    s2Title: "Buchung & Anzahlungen",
    s2Desc: "Buchungen werden nach klinischer Prüfung und ggf. Zahlung einer Anzahlung bestätigt. Es gelten spezifische Stornierungsbedingungen.",
    s3Title: "Haftung",
    s3Desc: "Die klinische Haftung liegt ausschließlich bei der behandelnden Klinik. GMedix ist für die Qualität der Koordination verantwortlich."
  },
  es: {
    back: "Volver al Inicio",
    title1: "Términos y",
    title2: "Condiciones",
    s1Title: "Alcance de los Servicios",
    s1Desc: "GMedix proporciona servicios de coordinación para el turismo médico. No somos un proveedor médico, sino un socio que le conecta con especialistas autorizados.",
    s2Title: "Reservas y Depósitos",
    s2Desc: "Las reservas se confirman tras la revisión clínica y el pago de un depósito. Se aplican políticas de cancelación específicas.",
    s3Title: "Responsabilidad",
    s3Desc: "La responsabilidad clínica recae exclusivamente en la clínica dental tratante. GMedix es responsable de la calidad de la coordinación."
  }
};

export default function TermsPage() {
  const { t } = useLanguage();
  const c = content[t.lang] || content.en;
  const isRtl = t.lang === 'ar';

  return (
    <div className={`bg-white min-h-screen pt-24 pb-32 ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
          <ArrowLeft size={14} className={isRtl ? "rotate-180" : ""} /> {c.back}
        </Link>
        
        <div className="bg-gray-100 rounded-[3rem] p-12 md:p-20 border border-gray-100 shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-12 uppercase">{c.title1} <span className="text-[#C9A96E] italic">{c.title2}</span></h1>
          
          <div className="space-y-12 text-gray-500 leading-relaxed">
            <section>
              <h2 className="text-[#0D1B2A] font-bold text-xl mb-4 uppercase tracking-tight">{c.s1Title}</h2>
              <p>{c.s1Desc}</p>
            </section>
            
            <section>
              <h2 className="text-[#0D1B2A] font-bold text-xl mb-4 uppercase tracking-tight">{c.s2Title}</h2>
              <p>{c.s2Desc}</p>
            </section>

            <section>
              <h2 className="text-[#0D1B2A] font-bold text-xl mb-4 uppercase tracking-tight">{c.s3Title}</h2>
              <p>{c.s3Desc}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
'''

content_cookies = '''"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../../../LanguageContext";

const content = {
  en: {
    back: "Back to Home",
    title1: "Cookie",
    title2: "Policy",
    s1Title: "Usage of Cookies",
    s1Desc: "We use cookies to improve your browsing experience, analyze site traffic, and understand where our audience is coming from. By browsing our website, you consent to our use of cookies.",
    s2Title: "Essential Cookies",
    s2Desc: "These cookies are strictly necessary to provide you with services available through our website and to use some of its features.",
    s3Title: "Analytics",
    s3Desc: "We use third-party tracking tools to help us understand how people use our site, so we can enhance the user experience."
  },
  ar: {
    back: "العودة للرئيسية",
    title1: "سياسة",
    title2: "ملفات تعريف الارتباط",
    s1Title: "استخدام ملفات تعريف الارتباط",
    s1Desc: "نستخدم ملفات تعريف الارتباط لتحسين تجربة التصفح الخاصة بك، وتحليل حركة زيارات الموقع. من خلال تصفح موقعنا، فإنك توافق على استخدامنا لملفات تعريف الارتباط.",
    s2Title: "ملفات تعريف الارتباط الأساسية",
    s2Desc: "هذه الملفات ضرورية للغاية لتزويدك بالخدمات المتاحة عبر موقعنا واستخدام بعض ميزاته.",
    s3Title: "التحليلات",
    s3Desc: "نستخدم أدوات تتبع تابعة لجهات خارجية لمساعدتنا في فهم كيفية استخدام الأشخاص لموقعنا، حتى نتمكن من تحسين تجربة المستخدم."
  },
  ru: {
    back: "Вернуться на главную",
    title1: "Политика",
    title2: "использования файлов cookie",
    s1Title: "Использование файлов cookie",
    s1Desc: "Мы используем файлы cookie для улучшения вашего просмотра, анализа трафика сайта. Просматривая наш веб-сайт, вы соглашаетесь с использованием файлов cookie.",
    s2Title: "Основные файлы cookie",
    s2Desc: "Эти файлы cookie строго необходимы для предоставления вам услуг, доступных через наш веб-сайт.",
    s3Title: "Аналитика",
    s3Desc: "Мы используем сторонние инструменты отслеживания, чтобы помочь нам понять, как люди используют наш сайт."
  },
  de: {
    back: "Zurück zur Startseite",
    title1: "Cookie",
    title2: "Richtlinie",
    s1Title: "Verwendung von Cookies",
    s1Desc: "Wir verwenden Cookies, um Ihr Surferlebnis zu verbessern und den Website-Traffic zu analysieren. Durch die Nutzung unserer Website stimmen Sie der Verwendung von Cookies zu.",
    s2Title: "Notwendige Cookies",
    s2Desc: "Diese Cookies sind zwingend erforderlich, um Ihnen die über unsere Website verfügbaren Dienste bereitzustellen.",
    s3Title: "Analytik",
    s3Desc: "Wir verwenden Tracking-Tools von Drittanbietern, um zu verstehen, wie Nutzer unsere Website verwenden."
  },
  es: {
    back: "Volver al Inicio",
    title1: "Política de",
    title2: "Cookies",
    s1Title: "Uso de Cookies",
    s1Desc: "Utilizamos cookies para mejorar su experiencia de navegación y analizar el tráfico del sitio. Al navegar por nuestro sitio web, usted acepta nuestro uso de cookies.",
    s2Title: "Cookies Esenciales",
    s2Desc: "Estas cookies son estrictamente necesarias para proporcionarle los servicios disponibles a través de nuestro sitio web.",
    s3Title: "Analítica",
    s3Desc: "Utilizamos herramientas de seguimiento de terceros para ayudarnos a entender cómo interactúan los usuarios con nuestro sitio."
  }
};

export default function CookiePolicyPage() {
  const { t } = useLanguage();
  const c = content[t.lang] || content.en;
  const isRtl = t.lang === 'ar';

  return (
    <div className={`bg-white min-h-screen pt-24 pb-32 ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
          <ArrowLeft size={14} className={isRtl ? "rotate-180" : ""} /> {c.back}
        </Link>
        
        <div className="bg-gray-100 rounded-[3rem] p-12 md:p-20 border border-gray-100 shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-12 uppercase">{c.title1} <span className="text-[#C9A96E] italic">{c.title2}</span></h1>
          
          <div className="space-y-12 text-gray-500 leading-relaxed">
            <section>
              <h2 className="text-[#0D1B2A] font-bold text-xl mb-4 uppercase tracking-tight">{c.s1Title}</h2>
              <p>{c.s1Desc}</p>
            </section>
            
            <section>
              <h2 className="text-[#0D1B2A] font-bold text-xl mb-4 uppercase tracking-tight">{c.s2Title}</h2>
              <p>{c.s2Desc}</p>
            </section>

            <section>
              <h2 className="text-[#0D1B2A] font-bold text-xl mb-4 uppercase tracking-tight">{c.s3Title}</h2>
              <p>{c.s3Desc}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
'''

with open("/home/gmedix/htdocs/gmedix.online/app/legal/terms-and-conditions/page.js", "w", encoding="utf-8") as f:
    f.write(content_terms)

with open("/home/gmedix/htdocs/gmedix.online/app/legal/cookie-policy/page.js", "w", encoding="utf-8") as f:
    f.write(content_cookies)

print("Updated legal pages")
