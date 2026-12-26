"use client";

import { useLanguage } from "../LanguageContext";
import { motion } from "framer-motion";
import { Calendar, Clock, Phone, MessageCircle, ShieldCheck, Loader2, Check } from "lucide-react";
import FadeIn from "../FadeIn";
import { useState } from "react";

export default function ConsultationPage() {
  const { t, lang } = useLanguage();
  const cf = t.contact?.form || {};
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    treatment: 'Dental Implants',
    message: ''
  });
  const [status, setStatus] = useState("idle"); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const data = new FormData();
      data.append('phone', formData.phone);
      data.append('firstName', formData.firstName);
      data.append('lastName', formData.lastName);
      data.append('email', formData.email);
      data.append('interestedTreatment', formData.treatment);
      data.append('message', formData.message);
      
      const response = await fetch('https://apis.gmedix.online/api/v1/website/form', {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ firstName: "", lastName: "", email: "", phone: "", message: "", treatment: "Dental Implants" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Consultation form error:", error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center p-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-gray-100 p-12 rounded-[3rem] border border-gray-100 text-center max-w-lg w-full shadow-2xl">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Check className="text-green-500" size={40} />
          </div>
          <h2 className="text-3xl font-black text-[#0D1B2A] uppercase tracking-tighter mb-4">
            {({ en: "Request Received", ru: "Запрос получен", de: "Anfrage erhalten", ar: "تم استلام الطلب", es: "Solicitud Recibida" }[lang] || "Request Received")}
          </h2>
          <p className="text-gray-500 mb-10 leading-relaxed">
            {({ en: "Thank you for your interest. A clinical coordinator will contact you shortly to discuss your assessment.", ru: "Благодарим за интерес. Клинический координатор свяжется с вами в ближайшее время для обсуждения оценки.", de: "Thank you for your interest. A clinical coordinator will contact you shortly to discuss your assessment.", ar: "Thank you for your interest. A clinical coordinator will contact you shortly to discuss your assessment.", es: "Gracias por su interés. Un coordinador clínico se pondrá en contacto con usted en breve para discutir su evaluación." }[lang] || "Thank you for your interest. A clinical coordinator will contact you shortly to discuss your assessment.")}
          </p>
          <button onClick={() => setStatus("idle")} className="w-full py-5 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all">
            {({ en: "Back to Form", ru: "Назад к форме", de: "Zurück zum Formular", ar: "العودة للنموذج", es: "Volver al Formulario" }[lang] || "Back to Form")}
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            {({ en: "Clinical Assessment", ru: "Клиническая оценка", de: "Klinische Bewertung", ar: "تقييم سريري", es: "Evaluación Clínica" }[lang] || "Clinical Assessment")}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-8 uppercase"
          >
            {({ en: "Book Your", ru: "Записаться на", de: "Buchen Sie Ihre", ar: "احجز", es: "Reserve su" }[lang] || "Book Your")}{" "}
            <span className="text-[#0D1B2A]/30 italic">{({ en: "Assessment", ru: "Оценку", de: "Bewertung", ar: "تقييمك", es: "Evaluación" }[lang] || "Assessment")}</span>
          </motion.h1>
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {({ en: "Your journey to clinical excellence begins with a professional evaluation.", ru: "Ваш путь к совершенству начинается с профессиональной оценки.", de: "Your journey to clinical excellence begins with a professional evaluation.", ar: "Your journey to clinical excellence begins with a professional evaluation.", es: "Su viaje hacia la excelencia clínica comienza con una evaluación profesional." }[lang] || "Your journey to clinical excellence begins with a professional evaluation.")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Booking Info */}
          <div className="space-y-12">
            <FadeIn direction="left">
               <div className="bg-gray-100 rounded-[3rem] p-12 border border-gray-100 shadow-2xl">
                  <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-8 tracking-tighter uppercase">
                    {({ en: "Why Book Now?", ru: "Почему сейчас?", de: "Warum jetzt buchen?", ar: "لماذا تحجز الآن؟", es: "¿Por qué reservar ahora?" }[lang] || "Why Book Now?")}
                  </h2>
                  <div className="space-y-8">
                     <div className="flex gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center shrink-0">
                           <ShieldCheck className="text-[#C9A96E]" size={24} />
                        </div>
                        <div>
                           <h4 className="text-[#0D1B2A] font-bold text-lg mb-2">
                             {({ en: "No-Obligation Review", ru: "Оценка без обязательств", de: "Unverbindliche Überprüfung", ar: "مراجعة بدون التزام", es: "Revisión sin Compromiso" }[lang] || "No-Obligation Review")}
                           </h4>
                           <p className="text-gray-500 text-sm">
                             {({ en: "Get a preliminary treatment plan based on your photos and history without any commitment.", ru: "Получите предварительный план лечения на основе ваших фото и истории болезни.", de: "Get a preliminary treatment plan based on your photos and history without any commitment.", ar: "Get a preliminary treatment plan based on your photos and history without any commitment.", es: "Obtenga un plan de tratamiento preliminar basado en sus fotos e historial sin ningún compromiso." }[lang] || "Get a preliminary treatment plan based on your photos and history without any commitment.")}
                           </p>
                        </div>
                     </div>
                     <div className="flex gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center shrink-0">
                           <Clock className="text-[#C9A96E]" size={24} />
                        </div>
                        <div>
                           <h4 className="text-[#0D1B2A] font-bold text-lg mb-2">
                             {({ en: "Fast Response", ru: "Быстрый ответ", de: "Schnelle Antwort", ar: "استجابة سريعة", es: "Respuesta Rápida" }[lang] || "Fast Response")}
                           </h4>
                           <p className="text-gray-500 text-sm">
                             {({ en: "Our clinical coordinators typically respond within 24-48 hours with a detailed assessment.", ru: "Наши координаторы обычно отвечают в течение 24-48 часов с подробной оценкой.", de: "Our clinical coordinators typically respond within 24-48 hours with a detailed assessment.", ar: "Our clinical coordinators typically respond within 24-48 hours with a detailed assessment.", es: "Nuestros coordinadores suelen responder en 24-48 horas con una evaluación detallada." }[lang] || "Our clinical coordinators typically respond within 24-48 hours with a detailed assessment.")}
                           </p>
                        </div>
                     </div>
                  </div>
               </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
               <div className="bg-[#C9A96E] rounded-[3rem] p-12 text-[#0D1B2A] shadow-2xl shadow-[#C9A96E]/20">
                  <h3 className="text-2xl font-black font-outfit mb-6 tracking-tighter uppercase">
                    {({ en: "Direct Assistance", ru: "Прямая помощь", de: "Direkte Hilfe", ar: "مساعدة مباشرة", es: "Asistencia Directa" }[lang] || "Direct Assistance")}
                  </h3>
                  <div className="space-y-6">
                     <a href="https://wa.me/905498728012" className="flex items-center gap-4 group">
                        <div className="w-10 h-10 rounded-xl bg-black/20 flex items-center justify-center group-hover:bg-black transition-all">
                           <MessageCircle size={20} />
                        </div>
                        <span className="font-bold">+90 549 872 80 12</span>
                     </a>
                     <a href="mailto:info@gmedix.online" className="flex items-center gap-4 group">
                        <div className="w-10 h-10 rounded-xl bg-black/20 flex items-center justify-center group-hover:bg-black transition-all">
                           <Phone size={20} />
                        </div>
                        <span className="font-bold">info@gmedix.online</span>
                     </a>
                  </div>
               </div>
            </FadeIn>
          </div>

          {/* Booking Form */}
          <FadeIn direction="right">
             <div className="bg-gray-100 rounded-[3rem] p-12 border border-gray-100 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                   <Calendar size={300} />
                </div>
                <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-10 tracking-tighter uppercase">
                  {cf.details || "Sus Datos"}
                </h2>
                <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ml-4">Nombre</label>
                          <input 
                            required
                            type="text" 
                            value={formData.firstName}
                            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                            className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all" 
                            placeholder="John" 
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ml-4">Apellido</label>
                          <input 
                            required
                            type="text" 
                            value={formData.lastName}
                            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                            className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all" 
                            placeholder="Doe" 
                          />
                       </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ml-4">{cf.email}</label>
                          <input 
                            required
                            type="email" 
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all" 
                            placeholder="john@example.com" 
                          />
                       </div>
                       <div className="space-y-2">
                        <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ml-4">{cf.phone}</label>
                        <input 
                          required
                          type="tel" 
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all" 
                          placeholder="+1 234 567 890" 
                        />
                       </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ml-4">{cf.interested}</label>
                      <select 
                        value={formData.treatment}
                        onChange={(e) => setFormData({...formData, treatment: e.target.value})}
                        className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all appearance-none"
                      >
                         <option className="bg-white" value="Dental Implants">{cf.treatments?.implants}</option>
                         <option className="bg-white" value="Hollywood Smile / Veneers">{cf.treatments?.hollywood}</option>
                         <option className="bg-white" value="General Dentistry">{cf.treatments?.general}</option>
                         <option className="bg-white" value="Orthodontics">{cf.treatments?.ortho}</option>
                         <option className="bg-white" value="Other">{cf.treatments?.other}</option>
                      </select>
                    </div>
                   <div className="space-y-2">
                      <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ml-4">{cf.message}</label>
                      <textarea 
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all h-32 resize-none" 
                        placeholder={({ en: "Tell us about your dental goals...", ru: "Расскажите о ваших целях...", de: "Tell us about your dental goals...", ar: "Tell us about your dental goals...", es: "Cuéntenos sobre sus objetivos dentales..." }[lang] || "Tell us about your dental goals...")}
                      ></textarea>
                   </div>
                   
                   {status === "error" && (
                     <p className="text-red-500 text-xs text-center">
                       {({ en: "An error occurred. Please try again or contact us via WhatsApp.", ru: "Произошла ошибка. Пожалуйста, попробуйте еще раз.", de: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie uns über WhatsApp.", ar: "حدث خطأ. يرجى المحاولة مرة أخرى أو الاتصال بنا عبر الواتساب.", es: "Ocurrió un error. Por favor, inténtelo de nuevo." }[lang] || "An error occurred. Please try again or contact us via WhatsApp.")}
                     </p>
                   )}
             
                   <button 
                     disabled={status === "loading"}
                     className="w-full py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-[1.02] transition-all shadow-xl shadow-[#C9A96E]/20 flex items-center justify-center gap-3 disabled:opacity-50"
                   >
                      {status === "loading" ? <Loader2 className="animate-spin" /> : null}
                      {({ en: "Request Free Assessment", ru: "Запросить бесплатную оценку", de: "Request Free Assessment", ar: "Request Free Assessment", es: "Solicitar Evaluación Gratuita" }[lang] || "Request Free Assessment")}
                   </button>
                   <p className="text-[10px] text-gray-600 text-center uppercase tracking-widest mt-6">
                      {cf.disclaimer}
                   </p>
                </form>
             </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
