"use client";

import { useLanguage } from "../LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Camera, ShieldCheck, ArrowLeft, X, Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, useRef } from "react";
import FadeIn from "../FadeIn";

export default function UploadPage() {
  const { t, lang } = useLanguage();
  const up = t.pages?.upload || {};
  const cf = t.contact?.form || {};
  
  const [files, setFiles] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    treatment: 'Dental Implants',
    message: ''
  });
  const [status, setStatus] = useState("idle"); // idle, uploading, success, error
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files)]);
    }
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (files.length === 0) {
      alert(({ en: "Please select at least one file.", ru: "Пожалуйста, выберите хотя бы один файл.", de: "Bitte wählen Sie mindestens eine Datei aus.", ar: "يرجى تحديد ملف واحد على الأقل.", es: "Por favor, seleccione al menos un archivo." }[lang] || "Please select at least one file."));
      return;
    }
    
    setStatus("uploading");
    
    try {
      const data = new FormData();
      data.append('phone', formData.phone);
      data.append('firstName', formData.firstName);
      data.append('lastName', formData.lastName);
      data.append('email', formData.email);
      data.append('interestedTreatment', formData.treatment);
      data.append('message', formData.message);
      
      files.forEach((file) => {
        data.append('photos', file);
      });

      const response = await fetch('https://apis.gmedix.online/api/v1/website/form', {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        setStatus("success");
        setFiles([]);
        setFormData({ firstName: "", lastName: "", email: "", phone: "", message: "", treatment: "Dental Implants" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Upload error:", error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center p-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-gray-100 p-12 rounded-[3rem] border border-gray-100 text-center max-w-lg w-full">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Check className="text-green-500" size={40} />
          </div>
          <h2 className="text-3xl font-black text-[#0D1B2A] uppercase tracking-tighter mb-4">
            {({ en: "Upload Successful", ru: "Загрузка завершена", de: "Erfolgreich hochgeladen", ar: "تم الرفع بنجاح", es: "Carga Exitosa" }[lang] || "Upload Successful")}
          </h2>
          <p className="text-gray-500 mb-10 leading-relaxed">
            {({ en: "Your files and contact details have been received. A coordinator will review them and contact you within 24 hours.", ru: "Ваши файлы и контактные данные получены. Координатор изучит их и свяжется с вами в течение 24 часов.", de: "Your files and contact details have been received. A coordinator will review them and contact you within 24 hours.", ar: "Your files and contact details have been received. A coordinator will review them and contact you within 24 hours.", es: "Sus archivos y datos de contacto han sido recibidos. Un coordinador los revisará y le contactará en 24 horas." }[lang] || "Your files and contact details have been received. A coordinator will review them and contact you within 24 hours.")}
          </p>
          <button onClick={() => setStatus("idle")} className="w-full py-5 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all">
            {({ en: "Upload More", ru: "Загрузить еще", de: "Mehr hochladen", ar: "رفع المزيد", es: "Subir Más" }[lang] || "Upload More")}
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-[#C9A96E] text-[10px] font-black uppercase tracking-[0.3em] mb-12 hover:text-[#0D1B2A] transition-colors">
          <ArrowLeft size={14} /> {({ en: "Back to Home", ru: "На главную", de: "Zurück zur Startseite", ar: "العودة للرئيسية", es: "Volver al Inicio" }[lang] || "Back to Home")}
        </Link>

        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black font-outfit text-[#0D1B2A] tracking-tighter mb-6 uppercase"
          >
            {(up.title || "Digital Assessment").split(" ")[0]} <span className="text-[#0D1B2A]/30 italic">{(up.title || "Assessment").split(" ")[1]}</span>
          </motion.h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto">
            {up.subtitle || "Upload your files securely for a preliminary clinical review."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          
          {/* File Picker */}
          <FadeIn>
             <div 
               onClick={() => fileInputRef.current?.click()}
               className="bg-gray-100 rounded-[3rem] p-12 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center group hover:border-[#C9A96E]/50 transition-all cursor-pointer relative overflow-hidden"
             >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  multiple 
                  className="hidden" 
                  accept="image/*,.pdf,.zip,.dicom"
                />
                <div className="w-20 h-20 rounded-3xl bg-[#C9A96E]/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                   <Upload className="text-[#C9A96E]" size={40} />
                </div>
                <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-4 tracking-tighter uppercase">{up.dropzone || "Drag & Drop Files"}</h3>
                <p className="text-gray-500 text-sm mb-8">{up.support || "Support for Panoramic X-rays (OPG), CT Scans (DICOM), and Intraoral Photos."}</p>
                <div className="px-10 py-5 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-[10px] group-hover:bg-[#C9A96E] group-hover:text-[#0D1B2A] transition-all">
                   {up.select || "Select Files to Upload"}
                </div>
             </div>
          </FadeIn>

          {/* Selected Files List */}
          <AnimatePresence>
            {files.length > 0 && (
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-3">
                <h4 className="text-[#0D1B2A] font-black text-[10px] uppercase tracking-widest opacity-50 px-2">{({ en: "Selected Files", ru: "Выбранные файлы", de: "Ausgewählte Dateien", ar: "الملفات المحددة", es: "Archivos Seleccionados" }[lang] || "Selected Files")}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {files.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-100 rounded-2xl border border-gray-100">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-8 h-8 bg-black/5 rounded-lg flex items-center justify-center shrink-0">
                          <Check className="text-[#C9A96E]" size={14} />
                        </div>
                        <span className="text-[#0D1B2A] text-xs font-bold truncate">{file.name}</span>
                      </div>
                      <button type="button" onClick={(e) => { e.stopPropagation(); removeFile(idx); }} className="text-gray-500 hover:text-red-500 transition-colors shrink-0">
                        <X size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Contact Details */}
          <FadeIn>
            <div className="bg-gray-100 rounded-[3rem] p-10 md:p-14 border border-gray-100">
              <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-10 uppercase tracking-tight">{cf.details || "Sus Datos"}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-2">Nombre</label>
                  <input 
                    required
                    type="text" 
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    placeholder="John"
                    className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-2">Apellido</label>
                  <input 
                    required
                    type="text" 
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    placeholder="Doe"
                    className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-2">Email</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="john@example.com"
                    className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-2">{cf.phone}</label>
                  <input 
                    required
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+1 234 567 890"
                    className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all"
                  />
                </div>
              </div>
              
              <div className="space-y-6 mb-10">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-2">{cf.interested || "Interested In"}</label>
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
              </div>

              <div className="space-y-2 mb-10">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-2">{up.additionalNotes || "Additional Notes"}</label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all resize-none"
                />
              </div>

              {status === "error" && (
                <p className="text-red-500 text-xs mb-6 text-center">
                  {({ en: "An error occurred. Please try again or contact us via WhatsApp.", ru: "Произошла ошибка. Пожалуйста, попробуйте еще раз или свяжитесь с нами через WhatsApp.", de: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie uns über WhatsApp.", ar: "حدث خطأ. يرجى المحاولة مرة أخرى أو الاتصال بنا عبر الواتساب.", es: "Ocurrió un error. Por favor, inténtelo de nuevo o contáctenos por WhatsApp." }[lang] || "An error occurred. Please try again or contact us via WhatsApp.")}
                </p>
              )}

              <button 
                type="submit"
                disabled={status === "uploading"}
                className="w-full py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-[#C9A96E]/30 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-3"
              >
                {status === "uploading" ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    {up.sending || "Sending..."}
                  </>
                ) : (
                  up.submit || "Submit Assessment"
                )}
              </button>
            </div>
          </FadeIn>

          {/* Help Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <FadeIn delay={0.1}>
                <div className="bg-gray-100 rounded-[2.5rem] p-10 border border-gray-100">
                   <h4 className="text-[#0D1B2A] font-black uppercase tracking-widest text-xs mb-6 flex items-center gap-3">
                      <Camera className="text-[#C9A96E]" size={18} /> {up.guide || "Photo Guide"}
                   </h4>
                   <ul className="space-y-4 text-gray-500 text-sm">
                      {(up.guideItems || []).map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                   </ul>
                </div>
             </FadeIn>
             <FadeIn delay={0.2}>
                <div className="bg-gray-100 rounded-[2.5rem] p-10 border border-gray-100 h-full">
                   <h4 className="text-[#0D1B2A] font-black uppercase tracking-widest text-xs mb-6 flex items-center gap-3">
                      <ShieldCheck className="text-[#C9A96E]" size={18} /> {up.privacy || "Data Privacy"}
                   </h4>
                   <p className="text-gray-500 text-sm leading-relaxed">
                      {up.privacyDesc || "Your clinical data is encrypted and handled in strict accordance with healthcare privacy standards."}
                   </p>
                </div>
             </FadeIn>
          </div>

        </form>
      </div>
    </div>
  );
}
