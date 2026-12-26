"use client";

import { useRef, useState, useEffect } from "react";
import FadeIn from "./FadeIn";

export default function ReviewSlider({ reviews }) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxScrollIndex, setMaxScrollIndex] = useState(0);

  useEffect(() => {
    const calculateMaxIndex = () => {
      if (!scrollRef.current) return;
      const container = scrollRef.current;
      if (!container.children.length) return;
      
      const cardWidth = container.children[0].offsetWidth;
      const gap = 32;
      const visibleWidth = container.clientWidth;
      const totalWidth = container.scrollWidth;
      
      // Maximum scrollable distance
      const maxScrollLeft = totalWidth - visibleWidth;
      // Convert to index
      const maxIdx = Math.max(0, Math.round(maxScrollLeft / (cardWidth + gap)));
      setMaxScrollIndex(maxIdx);

      // Adjust active index if it's now out of bounds due to resize
      if (activeIndex > maxIdx) {
        setActiveIndex(maxIdx);
      }
    };

    calculateMaxIndex();
    window.addEventListener('resize', calculateMaxIndex);
    return () => window.removeEventListener('resize', calculateMaxIndex);
  }, [reviews, activeIndex]);

  const scrollToIndex = (index) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cardWidth = container.children[0].offsetWidth;
    const gap = 32; // 2rem (gap-8)
    
    // Ensure we don't scroll past the max
    const safeIndex = Math.min(index, maxScrollIndex);
    
    container.scrollTo({
      left: safeIndex * (cardWidth + gap),
      behavior: 'smooth'
    });
    setActiveIndex(safeIndex);
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cardWidth = container.children[0].offsetWidth;
    const gap = 32;
    const scrollLeft = container.scrollLeft;
    
    // If we are at the very end of the scroll container, force the activeIndex to maxScrollIndex
    if (scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
      if (activeIndex !== maxScrollIndex) setActiveIndex(maxScrollIndex);
      return;
    }

    const newIndex = Math.round(scrollLeft / (cardWidth + gap));
    const safeIndex = Math.min(newIndex, maxScrollIndex);
    if (safeIndex !== activeIndex) {
      setActiveIndex(safeIndex);
    }
  };

  if (!reviews || reviews.length === 0) return null;

  return (
    <div className="w-full relative group">
      {/* Left Button */}
      <button 
        onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 bg-black/10 hover:bg-[#C9A96E] backdrop-blur-md rounded-full flex items-center justify-center text-[#0D1B2A] z-10 transition-all duration-300 opacity-0 group-hover:opacity-100 disabled:opacity-0 disabled:cursor-not-allowed"
        disabled={activeIndex === 0}
        aria-label="Previous review"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </button>

      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 px-4 md:px-0 items-stretch"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {reviews.map((review, idx) => (
          <div 
            key={idx} 
            className="snap-center sm:snap-start shrink-0 w-[85vw] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.33rem)] flex"
          >
            <FadeIn delay={0.1 * (idx % 3)} className="flex w-full">
              <div className="bg-gray-100 p-10 rounded-[2.5rem] text-[#0D1B2A] flex flex-col w-full shadow-2xl border border-gray-100 hover:border-[#C9A96E]/30 transition-all duration-500 group/card">
                <div className="flex gap-1 mb-8 text-[#C9A96E]">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-500 italic mb-10 flex-grow text-lg leading-relaxed font-medium">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#C9A96E]/10 flex items-center justify-center text-[#C9A96E] font-black text-xs">
                    {review.name.charAt(0)}
                  </div>
                  <h4 className="font-black font-outfit text-[#0D1B2A] uppercase tracking-widest text-xs">{review.name}</h4>
                </div>
              </div>
            </FadeIn>
          </div>
        ))}
      </div>

      {/* Right Button */}
      <button 
        onClick={() => scrollToIndex(Math.min(maxScrollIndex, activeIndex + 1))}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 bg-black/10 hover:bg-[#C9A96E] backdrop-blur-md rounded-full flex items-center justify-center text-[#0D1B2A] z-10 transition-all duration-300 opacity-0 group-hover:opacity-100 disabled:opacity-0 disabled:cursor-not-allowed"
        disabled={activeIndex >= maxScrollIndex}
        aria-label="Next review"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
      </button>

      <div className="flex justify-center gap-3 mt-6">
        {[...Array(maxScrollIndex + 1)].map((_, idx) => (
          <button
            key={idx}
            onClick={() => scrollToIndex(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${activeIndex === idx ? 'bg-[#C9A96E] w-8' : 'bg-white/20 hover:bg-white/40'}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
