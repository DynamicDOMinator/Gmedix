import os

content = '''"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Shield } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../../../LanguageContext";

const content = {
  en: {
    back: "Back to Home",
    title1: "Privacy",
    title2: "Policy",
    s1Title: "Data Collection",
    s1Desc: "We collect personal information necessary for clinical assessment and travel coordination, including medical history, X-rays, and contact details. All data is handled in compliance with international privacy standards.",
    s2Title: "Data Usage",
    s2Desc: "Your information is shared only with the licensed clinical team in Turkey responsible for your treatment and the logistics team coordinating your journey.",
    s3Title: "Security",
    s3Desc: "We implement robust technical and organizational measures to protect your sensitive medical and personal data against unauthorized access."
  },
  ar: {
    back: "العودة للرئيسية",
    title1: "سياسة",
    title2: "الخصوصية",
    s1Title: "جمع البيانات",
    s1Desc: "نقوم بجمع المعلومات الشخصية اللازمة للتقييم السريري وتنسيق السفر، بما في ذلك التاريخ الطبي والأشعة السينية وتفاصيل الاتصال. يتم التعامل مع جميع البيانات وفقاً لمعايير الخصوصية الدولية.",
    s2Title: "استخدام البيانات",
    s2Desc: "تتم مشاركة معلوماتك فقط مع الفريق السريري المرخص في تركيا المسؤول عن علاجك والفريق اللوجستي الذي ينسق رحلتك.",
    s3Title: "الأمان",
    s3Desc: "نقوم بتنفيذ تدابير فنية وتنظيمية قوية لحماية بياناتك الطبية والشخصية الحساسة ضد الوصول غير المصرح به."
  },
  ru: {
    back: "Вернуться на главную",
    title1: "Политика",
    title2: "Конфиденциальности",
    s1Title: "Сбор данных",
    s1Desc: "Мы собираем личную информацию, необходимую для клинической оценки и координации поездки, включая историю болезни, рентгеновские снимки и контактные данные. Все данные обрабатываются в соответствии с международными стандартами конфиденциальности.",
    s2Title: "Использование данных",
    s2Desc: "Ваша информация передается только лицензированной клинической команде в Турции, ответственной за ваше лечение, и логистической команде, координирующей вашу поездку.",
    s3Title: "Безопасность",
    s3Desc: "Мы применяем надежные технические и организационные меры для защиты ваших конфиденциальных медицинских и личных данных от несанкционированного доступа."
  },
  de: {
    back: "Zurück zur Startseite",
    title1: "Datenschutz",
    title2: "Richtlinie",
    s1Title: "Datenerhebung",
    s1Desc: "Wir erfassen persönliche Informationen, die für die klinische Beurteilung und Reisekoordination erforderlich sind, einschließlich Krankengeschichte, Röntgenbildern und Kontaktdaten. Alle Daten werden in Übereinstimmung mit internationalen Datenschutzstandards behandelt.",
    s2Title: "Datennutzung",
    s2Desc: "Ihre Informationen werden nur mit dem lizenzierten klinischen Team in der Türkei geteilt, das für Ihre Behandlung verantwortlich ist, sowie mit dem Logistikteam, das Ihre Reise koordiniert.",
    s3Title: "Sicherheit",
    s3Desc: "Wir setzen robuste technische und organisatorische Maßnahmen ein, um Ihre sensiblen medizinischen und persönlichen Daten vor unbefugtem Zugriff zu schützen."
  },
  es: {
    back: "Volver al Inicio",
    title1: "Política",
    title2: "De Privacidad",
    s1Title: "Recopilación de Datos",
    s1Desc: "Recopilamos información personal necesaria para la evaluación clínica y la coordinación del viaje, incluyendo el historial médico, radiografías y datos de contacto. Todos los datos se manejan en cumplimiento de los estándares internacionales de privacidad.",
    s2Title: "Uso de Datos",
    s2Desc: "Su información se comparte únicamente con el equipo clínico con licencia en Turquía responsable de su tratamiento y el equipo de logística que coordina su viaje.",
    s3Title: "Seguridad",
    s3Desc: "Implementamos medidas técnicas y organizativas robustas para proteger sus datos médicos y personales sensibles contra el acceso no autorizado."
  }
};

export default function PrivacyPolicyPage() {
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

with open("/home/gmedix/htdocs/gmedix.online/app/legal/privacy-policy/page.js", "w", encoding="utf-8") as f:
    f.write(content)

print("Updated privacy policy page")
