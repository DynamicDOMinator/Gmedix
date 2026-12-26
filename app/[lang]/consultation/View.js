"use client";

import { useLanguage } from "../../LanguageContext";
import { motion } from "framer-motion";
import { Calendar, Clock, Mail, MessageCircle, ShieldCheck, Loader2, Check } from "lucide-react";
import FadeIn from "../../FadeIn";
import { PageTitle, Rich } from "../../Sections";
import { useState } from "react";

export default function ConsultationPage({ c }) {
  const { t } = useLanguage();
  const cf = t.form;
  const error = c.error;
  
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
            {cf.received}
          </h2>
          <p className="text-gray-500 mb-10 leading-relaxed">
            {c.success}
          </p>
          <button onClick={() => setStatus("idle")} className="w-full py-5 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all">
            {cf.back}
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
            {c.name}
          </motion.span>
          <PageTitle text={c.h1} />
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
            {c.lead[0].p}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Booking Info */}
          <div className="space-y-12">
            <FadeIn direction="left">
               <div className="bg-gray-100 rounded-[3rem] p-8 md:p-12 border border-gray-100 shadow-2xl">
                  <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-8 tracking-tighter uppercase">
                    {t.consult.why}
                  </h2>
                  <div className="space-y-8">
                     <div className="flex gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center shrink-0">
                           <ShieldCheck className="text-[#C9A96E]" size={24} />
                        </div>
                        <div>
                           <h4 className="text-[#0D1B2A] font-bold text-lg mb-2">
                             {t.consult.items[0].title}
                           </h4>
                           <p className="text-gray-500 text-sm">
                             {t.consult.items[0].text}
                           </p>
                        </div>
                     </div>
                     <div className="flex gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center shrink-0">
                           <Clock className="text-[#C9A96E]" size={24} />
                        </div>
                        <div>
                           <h4 className="text-[#0D1B2A] font-bold text-lg mb-2">
                             {t.consult.items[1].title}
                           </h4>
                           <p className="text-gray-500 text-sm">
                             {t.consult.items[1].text}
                           </p>
                        </div>
                     </div>
                  </div>
               </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
               <div className="bg-[#C9A96E] rounded-[3rem] p-8 md:p-12 text-[#0D1B2A] shadow-2xl shadow-[#C9A96E]/20">
                  <h3 className="text-2xl font-black font-outfit mb-6 tracking-tighter uppercase">
                    {t.consult.direct}
                  </h3>
                  <div className="space-y-6">
                     <a href={t.phone.whatsapp} className="flex items-center gap-4 group">
                        <div className="w-10 h-10 rounded-xl bg-black/20 flex items-center justify-center group-hover:bg-white transition-all">
                           <MessageCircle size={20} />
                        </div>
                        <span className="font-bold" dir="ltr">{t.phone.display}</span>
                     </a>
                     <a href="mailto:patientcare@gmedix.online" className="flex items-center gap-4 group">
                        <div className="w-10 h-10 rounded-xl bg-black/20 flex items-center justify-center group-hover:bg-white transition-all">
                           <Mail size={20} />
                        </div>
                        <span className="font-bold break-all">patientcare@gmedix.online</span>
                     </a>
                  </div>
               </div>
            </FadeIn>
          </div>

          {/* Booking Form */}
          <FadeIn direction="right">
             <div className="bg-gray-100 rounded-[3rem] p-8 md:p-12 border border-gray-100 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 end-0 p-12 opacity-5 pointer-events-none">
                   <Calendar size={300} />
                </div>
                <h2 className="text-3xl font-black font-outfit text-[#0D1B2A] mb-10 tracking-tighter uppercase">
                  {cf.details}
                </h2>
                <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ms-4">{cf.firstName}</label>
                          <input 
                            required
                            type="text" 
                            value={formData.firstName}
                            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                            className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all rtl:text-right" 
                           
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ms-4">{cf.lastName}</label>
                          <input 
                            required
                            type="text" 
                            value={formData.lastName}
                            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                            className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all rtl:text-right" 
                           
                          />
                       </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ms-4">{cf.email}</label>
                          <input 
                            required
                            type="email" dir="ltr" 
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all rtl:text-right" 
                            placeholder="john@example.com" 
                          />
                       </div>
                       <div className="space-y-2">
                        <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ms-4">{cf.phone}</label>
                        <input 
                          required
                          type="tel" dir="ltr" 
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all rtl:text-right" 
                          placeholder="+1 234 567 890" 
                        />
                       </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ms-4">{cf.interested}</label>
                      <select 
                        value={formData.treatment}
                        onChange={(e) => setFormData({...formData, treatment: e.target.value})}
                        className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all rtl:text-right appearance-none"
                      >
                         <option className="bg-white" value="Dental Implants">{cf.treatments.implants}</option>
                         <option className="bg-white" value="Hollywood Smile / Veneers">{cf.treatments.hollywood}</option>
                         <option className="bg-white" value="General Dentistry">{cf.treatments.general}</option>
                         <option className="bg-white" value="Orthodontics">{cf.treatments.ortho}</option>
                         <option className="bg-white" value="Other">{cf.treatments.other}</option>
                      </select>
                    </div>
                   <div className="space-y-2">
                      <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ms-4">{cf.message}</label>
                      <textarea 
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-black/5 border border-gray-200 rounded-2xl px-6 py-4 text-[#0D1B2A] focus:outline-none focus:border-[#C9A96E] transition-all rtl:text-right h-32 resize-none" 
                        placeholder={cf.messageHint}
                      ></textarea>
                   </div>
                   
                   <label className="flex items-start gap-3 text-gray-500 text-xs leading-relaxed cursor-pointer">
                      <input type="checkbox" required className="mt-1 w-4 h-4 accent-[#C9A96E] shrink-0" />
                      <span><Rich text={c.consent} /></span>
                    </label>

                   {status === "error" && (
                     <p className="text-red-500 text-xs text-center">
                       {error}
                     </p>
                   )}
             
                   <button 
                     disabled={status === "loading"}
                     className="w-full py-6 bg-[#C9A96E] text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-[1.02] transition-all shadow-xl shadow-[#C9A96E]/20 flex items-center justify-center gap-3 disabled:opacity-50"
                   >
                      {status === "loading" ? <Loader2 className="animate-spin" /> : null}
                      {c.submit}
                   </button>
                   <p className="text-[10px] text-gray-600 text-center mt-6">
                      {c.under}
                   </p>
                </form>
             </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
