"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";

export default function Gallery({ images }) {
  if (!images || images.length === 0) return null;

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
      {images.map((src, idx) => (
        <div key={idx} className="break-inside-avoid mb-6">
          <FadeIn delay={0.05 * (idx % 6)}>
            <div className="relative rounded-[2.5rem] overflow-hidden group shadow-2xl border border-gray-100">
              <Image 
                src={src} 
                alt={`Clinic Gallery ${idx + 1}`} 
                width={800} 
                height={600} 
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700" 
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-start p-8">
                <div className="translate-y-4 group-hover:translate-y-0 transition-all duration-500 text-[#0D1B2A] font-outfit font-black uppercase tracking-widest text-[10px] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#C9A96E] flex items-center justify-center shadow-lg">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
                  </div>
                  Clinical Excellence
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      ))}
    </div>
  );
}
