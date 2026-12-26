"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";
import { Rich } from "./Sections";

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        
        return (
          <FadeIn delay={0.1 * idx} key={idx}>
            <div 
              className={`rounded-[2rem] overflow-hidden transition-all duration-500 ${isOpen ? 'bg-gray-100 shadow-2xl shadow-black/50 border-gray-200' : 'bg-gray-100/50 border-gray-100 hover:border-gray-300'} border`}
            >
              <button 
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full px-8 py-6 flex items-center justify-between text-start focus:outline-none group"
              >
                <span className={`font-black font-outfit text-base tracking-tight leading-snug ${isOpen ? 'text-[#C9A96E]' : 'text-gray-600 group-hover:text-[#0D1B2A]'} transition-colors`}>
                  {item.q}
                </span>
                <span className={`ms-6 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-500 shrink-0 ${isOpen ? 'rotate-180 bg-[#C9A96E] text-white shadow-lg shadow-[#C9A96E]/30' : 'bg-black/5 text-gray-500'}`}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </span>
              </button>
              
              <div 
                className={`transition-all duration-500 ease-in-out ${isOpen ? 'opacity-100 max-h-[900px]' : 'opacity-0 max-h-0'}`}
              >
                <div className="px-8 pb-8 pt-0 text-gray-500 text-sm leading-relaxed font-medium">
                  <Rich text={item.a} />
                </div>
              </div>
            </div>
          </FadeIn>
        );
      })}
    </div>
  );
}
