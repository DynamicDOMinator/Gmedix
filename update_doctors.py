import os

content = '''"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Quote } from "lucide-react";
import FadeIn from "../FadeIn";
import { useLanguage } from "../LanguageContext";

const pageTranslations = {
  en: {
    badge: "The Clinical Team",
    title1: "Meet Our",
    title2: "Specialists",
    intro: "Our clinicians don't work from templates. Each patient's case is reviewed individually, discussed across disciplines where needed, and treated by the specialist most qualified for that specific situation. You will know exactly who is treating you, and why, before you travel.",
    doctors: [
      {
        name: "Dr. Emre Yılmaz",
        title: "Implantologist",
        specialty: "Dental Implants & Full-Arch Rehabilitation",
        photo: "/doctor_emre.png",
        credentials: [
          "Specialist in Oral Implantology — over 12 years of dedicated implant practice",
          "Trained in advanced All-on-4 and All-on-6 protocols, Straumann & Nobel Biocare systems",
          "Member of the Turkish Society of Oral Implantology (TSOI)",
        ],
        quote: "I don't measure success by the procedure — I measure it by whether my patient feels completely comfortable with every decision they made before they sat in my chair.",
      },
      {
        name: "Dr. Ayşe Kaya",
        title: "Cosmetic Dentistry Specialist",
        specialty: "Porcelain Veneers, Smile Design & Aesthetic Restorations",
        photo: "/doctor_ayse.png",
        credentials: [
          "Specialist in Cosmetic and Restorative Dentistry — 10+ years of smile design experience",
          "Certified in Digital Smile Design (DSD) and E-Max ceramic veneer fabrication",
          "Continuing education member of the European Academy of Esthetic Dentistry (EAED)",
        ],
        quote: "A beautiful smile starts with an honest conversation about what you want — and what will genuinely suit you for the next twenty years.",
      },
      {
        name: "Dr. Mehmet Arslan",
        title: "Orthodontist & Periodontist",
        specialty: "Orthodontics, Gum Health & Bone Grafting",
        photo: "/doctor_mehmet.png",
        credentials: [
          "Dual specialist in Orthodontics and Periodontics — 15+ years of combined clinical experience",
          "Advanced training in clear aligner therapy, guided bone regeneration (GBR), and gum surgery",
          "Member of the Turkish Orthodontic Society and the European Federation of Periodontology (EFP)",
        ],
        quote: "The foundation of any great cosmetic result is a healthy periodontium. I make sure the structure is right before anything aesthetic begins.",
      }
    ]
  },
  ar: {
    badge: "الفريق الطبي",
    title1: "تعرف على",
    title2: "أطبائنا",
    intro: "أطباؤنا لا يعملون بقوالب جاهزة. يتم مراجعة حالة كل مريض على حدة، ومناقشتها عبر التخصصات عند الحاجة، ومعالجتها من قبل الأخصائي الأنسب لتلك الحالة المعينة. ستعرف بالضبط من سيعالجك، ولماذا، قبل أن تسافر.",
    doctors: [
      {
        name: "د. إيمري يلماز",
        title: "أخصائي زراعة الأسنان",
        specialty: "زراعة الأسنان وإعادة تأهيل الفك بالكامل",
        photo: "/doctor_emre.png",
        credentials: [
          "أخصائي في زراعة الأسنان — أكثر من 12 عاماً من الممارسة المخصصة للزراعة",
          "مدرب على بروتوكولات All-on-4 و All-on-6 المتقدمة، وأنظمة Straumann و Nobel Biocare",
          "عضو الجمعية التركية لزراعة الأسنان (TSOI)",
        ],
        quote: "أنا لا أقيس النجاح بالإجراء نفسه — بل أقيسه بمدى شعور مريضي بالراحة التامة مع كل قرار اتخذه قبل أن يجلس على كرسي العلاج.",
      },
      {
        name: "د. عائشة كايا",
        title: "أخصائية تجميل الأسنان",
        specialty: "فينير البورسلين، تصميم الابتسامة والترميمات التجميلية",
        photo: "/doctor_ayse.png",
        credentials: [
          "أخصائية في طب الأسنان التجميلي والترميمي — أكثر من 10 سنوات من الخبرة في تصميم الابتسامة",
          "معتمدة في تصميم الابتسامة الرقمي (DSD) وتصنيع قشور E-Max الخزفية",
          "عضو في الأكاديمية الأوروبية لطب الأسنان التجميلي (EAED)",
        ],
        quote: "الابتسامة الجميلة تبدأ بمحادثة صادقة حول ما تريده — وما سيناسبك حقاً للعشرين عاماً القادمة.",
      },
      {
        name: "د. محمد أرسلان",
        title: "أخصائي تقويم وأمراض اللثة",
        specialty: "تقويم الأسنان، صحة اللثة وزراعة العظام",
        photo: "/doctor_mehmet.png",
        credentials: [
          "أخصائي مزدوج في تقويم الأسنان وأمراض اللثة — أكثر من 15 عاماً من الخبرة السريرية المجمعة",
          "تدريب متقدم في العلاج بالتقويم الشفاف، تجديد العظام الموجه (GBR)، وجراحة اللثة",
          "عضو الجمعية التركية لتقويم الأسنان والاتحاد الأوروبي لأمراض اللثة (EFP)",
        ],
        quote: "أساس أي نتيجة تجميلية رائعة هو لثة صحية. أنا أتأكد من أن البنية سليمة قبل أن يبدأ أي عمل تجميلي.",
      }
    ]
  },
  ru: {
    badge: "МЕДИЦИНСКАЯ КОМАНДА",
    title1: "Познакомьтесь с нашими",
    title2: "Специалистами",
    intro: "Наши врачи не работают по шаблонам. Случай каждого пациента рассматривается индивидуально, обсуждается специалистами разных профилей при необходимости и лечится врачом, наиболее квалифицированным для данной конкретной ситуации. Вы будете точно знать, кто вас лечит и почему, еще до поездки.",
    doctors: [
      {
        name: "Д-р Эмре Йылмаз",
        title: "Имплантолог",
        specialty: "Зубные имплантаты и полная реабилитация челюсти",
        photo: "/doctor_emre.png",
        credentials: [
          "Специалист по хирургической имплантологии — более 12 лет специализированной практики",
          "Прошел обучение передовым протоколам All-on-4 и All-on-6, системам Straumann и Nobel Biocare",
          "Член Турецкого общества оральной имплантологии (TSOI)",
        ],
        quote: "Я измеряю успех не процедурой — я измеряю его тем, чувствует ли мой пациент себя абсолютно комфортно с каждым решением, которое он принял, прежде чем сесть в мое кресло.",
      },
      {
        name: "Д-р Айше Кая",
        title: "Специалист по эстетической стоматологии",
        specialty: "Фарфоровые виниры, дизайн улыбки и эстетические реставрации",
        photo: "/doctor_ayse.png",
        credentials: [
          "Специалист по эстетической и реставрационной стоматологии — более 10 лет опыта в дизайне улыбки",
          "Сертифицирована в Digital Smile Design (DSD) и изготовлении керамических виниров E-Max",
          "Член Европейской академии эстетической стоматологии (EAED)",
        ],
        quote: "Красивая улыбка начинается с честного разговора о том, чего вы хотите — и что действительно подойдет вам на ближайшие двадцать лет.",
      },
      {
        name: "Д-р Мехмет Арслан",
        title: "Ортодонт и пародонтолог",
        specialty: "Ортодонтия, здоровье десен и костная пластика",
        photo: "/doctor_mehmet.png",
        credentials: [
          "Двойная специализация в ортодонтии и пародонтологии — более 15 лет клинического опыта",
          "Глубокие знания в области лечения элайнерами, направленной костной регенерации (GBR) и хирургии десен",
          "Член Турецкого ортодонтического общества и Европейской федерации пародонтологии (EFP)",
        ],
        quote: "Основа любого отличного косметического результата — здоровый пародонт. Я слежу за тем, чтобы структура была правильной, прежде чем начнется эстетическая работа.",
      }
    ]
  },
  de: {
    badge: "DAS KLINISCHE TEAM",
    title1: "Lernen Sie unsere",
    title2: "Spezialisten kennen",
    intro: "Unsere Kliniker arbeiten nicht nach Schablonen. Jeder Fall wird individuell geprüft, bei Bedarf fachübergreifend besprochen und von dem für diese spezifische Situation am besten qualifizierten Spezialisten behandelt. Sie wissen genau, wer Sie behandelt und warum, bevor Sie reisen.",
    doctors: [
      {
        name: "Dr. Emre Yılmaz",
        title: "Implantologe",
        specialty: "Zahnimplantate & Vollkiefer-Rehabilitation",
        photo: "/doctor_emre.png",
        credentials: [
          "Spezialist für orale Implantologie — über 12 Jahre engagierte Implantatpraxis",
          "Ausgebildet in fortgeschrittenen All-on-4 und All-on-6 Protokollen, Straumann & Nobel Biocare Systemen",
          "Mitglied der Türkischen Gesellschaft für Orale Implantologie (TSOI)",
        ],
        quote: "Ich messe den Erfolg nicht am Eingriff — ich messe ihn daran, ob sich mein Patient mit jeder Entscheidung, die er vor dem Platznehmen auf meinem Stuhl getroffen hat, völlig wohl fühlt.",
      },
      {
        name: "Dr. Ayşe Kaya",
        title: "Spezialistin für ästhetische Zahnheilkunde",
        specialty: "Porzellan-Veneers, Smile Design & Ästhetische Restaurationen",
        photo: "/doctor_ayse.png",
        credentials: [
          "Spezialistin für ästhetische und restaurative Zahnheilkunde — 10+ Jahre Erfahrung im Smile Design",
          "Zertifiziert in Digital Smile Design (DSD) und E-Max Keramik-Veneer-Herstellung",
          "Mitglied der Europäischen Akademie für Ästhetische Zahnheilkunde (EAED)",
        ],
        quote: "Ein schönes Lächeln beginnt mit einem ehrlichen Gespräch darüber, was Sie wollen — und was Ihnen in den nächsten zwanzig Jahren wirklich stehen wird.",
      },
      {
        name: "Dr. Mehmet Arslan",
        title: "Kieferorthopäde & Parodontologe",
        specialty: "Kieferorthopädie, Zahnfleischgesundheit & Knochenaufbau",
        photo: "/doctor_mehmet.png",
        credentials: [
          "Doppelte Spezialisierung in Kieferorthopädie und Parodontologie — 15+ Jahre kombinierte klinische Erfahrung",
          "Fortgeschrittene Ausbildung in Clear Aligner Therapie, gesteuerter Knochenregeneration (GBR) und Zahnfleischchirurgie",
          "Mitglied der Türkischen Kieferorthopädischen Gesellschaft und der Europäischen Föderation für Parodontologie (EFP)",
        ],
        quote: "Das Fundament für jedes großartige kosmetische Ergebnis ist ein gesundes Parodontium. Ich stelle sicher, dass die Struktur stimmt, bevor etwas Ästhetisches beginnt.",
      }
    ]
  },
  es: {
    badge: "EL EQUIPO CLÍNICO",
    title1: "Conozca a nuestros",
    title2: "Especialistas",
    intro: "Nuestros médicos no trabajan con plantillas. El caso de cada paciente se revisa individualmente, se discute entre disciplinas cuando es necesario, y es tratado por el especialista más cualificado para esa situación específica. Usted sabrá exactamente quién le está tratando, y por qué, antes de viajar.",
    doctors: [
      {
        name: "Dr. Emre Yılmaz",
        title: "Implantólogo",
        specialty: "Implantes Dentales y Rehabilitación de Arco Completo",
        photo: "/doctor_emre.png",
        credentials: [
          "Especialista en Implantología Oral — más de 12 años de práctica dedicada a implantes",
          "Formado en protocolos avanzados All-on-4 y All-on-6, sistemas Straumann y Nobel Biocare",
          "Miembro de la Sociedad Turca de Implantología Oral (TSOI)",
        ],
        quote: "No mido el éxito por el procedimiento — lo mido por si mi paciente se siente completamente cómodo con cada decisión que tomó antes de sentarse en mi silla.",
      },
      {
        name: "Dra. Ayşe Kaya",
        title: "Especialista en Odontología Estética",
        specialty: "Carillas de Porcelana, Diseño de Sonrisa y Restauraciones Estéticas",
        photo: "/doctor_ayse.png",
        credentials: [
          "Especialista en Odontología Estética y Restauradora — más de 10 años de experiencia en diseño de sonrisas",
          "Certificada en Digital Smile Design (DSD) y fabricación de carillas cerámicas E-Max",
          "Miembro de educación continua de la Academia Europea de Odontología Estética (EAED)",
        ],
        quote: "Una hermosa sonrisa comienza con una conversación honesta sobre lo que usted quiere — y lo que realmente le convendrá para los próximos veinte años.",
      },
      {
        name: "Dr. Mehmet Arslan",
        title: "Ortodoncista y Periodoncista",
        specialty: "Ortodoncia, Salud de las Encías e Injerto Óseo",
        photo: "/doctor_mehmet.png",
        credentials: [
          "Doble especialidad en Ortodoncia y Periodoncia — más de 15 años de experiencia clínica combinada",
          "Entrenamiento avanzado en terapia de alineadores transparentes, regeneración ósea guiada (GBR) y cirugía de encías",
          "Miembro de la Sociedad de Ortodoncia Turca y la Federación Europea de Periodoncia (EFP)",
        ],
        quote: "La base de cualquier gran resultado cosmético es un periodonto saludable. Me aseguro de que la estructura sea la correcta antes de que comience cualquier cosa estética.",
      }
    ]
  }
};

export default function DoctorsPage() {
  const { lang, dir } = useLanguage();
  const t = pageTranslations[lang] || pageTranslations.en;

  return (
    <div className="bg-white min-h-screen pb-32 pt-20" dir={dir}>
      {/* Page Header */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#C9A96E]/5 blur-[120px] rounded-full"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block">
              {t.badge}
            </span>
            <h1 className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-10 uppercase leading-[0.9]">
              {t.title1} <br />
              <span className="text-[#0D1B2A]/30 italic">{t.title2}</span>
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
              {t.intro}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Doctor Cards */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-10">
          {t.doctors.map((doc, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="bg-white rounded-[2.5rem] border border-gray-100 hover:border-[#C9A96E]/20 transition-all duration-500 overflow-hidden group">
                <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-0">
                  {/* Photo */}
                  <div className="relative h-72 md:h-auto md:min-h-[360px] overflow-hidden">
                    <Image
                      src={doc.photo}
                      alt={`${doc.name} — ${doc.title}`}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-linear-to-${dir === 'rtl' ? 'l' : 'r'} from-transparent via-transparent to-white hidden md:block`}></div>
                    <div className="absolute inset-0 bg-linear-to-t from-white via-transparent to-transparent md:hidden"></div>
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="mb-6">
                      <h2 className="text-3xl md:text-4xl font-bold font-outfit text-[#0D1B2A] mb-2">{doc.name}</h2>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[#C9A96E] font-semibold text-lg">{doc.title}</span>
                        <span className="text-gray-300 hidden md:block">•</span>
                        <span className="text-gray-500">{doc.specialty}</span>
                      </div>
                    </div>

                    <div className="mb-8 space-y-4">
                      {doc.credentials.map((cred, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle size={18} className="text-[#C9A96E] mt-1 shrink-0" />
                          <span className="text-gray-600 leading-relaxed">{cred}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-6 relative border border-gray-100">
                      <Quote size={24} className="text-[#C9A96E]/20 absolute top-6 right-6" />
                      <p className="text-gray-600 italic leading-relaxed relative z-10 pr-8">
                        "{doc.quote}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-[#0D1B2A] mb-8 tracking-tight">
              {lang === 'ar' ? 'هل أنت مستعد لمناقشة حالتك؟' : 
               lang === 'ru' ? 'Готовы обсудить ваш случай?' : 
               lang === 'de' ? 'Bereit, Ihren Fall zu besprechen?' : 
               lang === 'es' ? '¿Listo para discutir su caso?' : 
               'Ready to discuss your case?'}
            </h2>
            <Link
              href="/medical-tourism/patient-journey"
              className="inline-flex items-center gap-2 bg-[#C9A96E] text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-[#B89A60] transition-colors shadow-xl shadow-[#C9A96E]/20"
            >
              {lang === 'ar' ? 'تعرف على رحلة المريض' : 
               lang === 'ru' ? 'Узнайте о пути пациента' : 
               lang === 'de' ? 'Erfahren Sie mehr über den Patientenweg' : 
               lang === 'es' ? 'Vea el viaje del paciente' : 
               'See How We Plan Your Journey'}
              <ArrowRight size={18} className={dir === 'rtl' ? 'rotate-180' : ''} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
'''

with open("/home/gmedix/htdocs/gmedix.online/app/doctors/page.js", "w", encoding="utf-8") as f:
    f.write(content)

print("Doctors page updated")
