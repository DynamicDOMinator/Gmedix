"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "../LanguageContext";
import FadeIn from "../FadeIn";
import FAQAccordion from "../FAQAccordion";

export default function DentalImplants() {
  const { t } = useLanguage();
  const pageT = t.pages?.dental;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <video
            src="/video section.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white"></div>
        </div>

        <FadeIn direction="up">
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <span className="inline-block py-1 px-3 rounded-full bg-[#C9A96E]/20 text-[#C9A96E] text-sm font-bold tracking-widest uppercase mb-6 border border-[#C9A96E]/30">
              DENTAL IMPLANTS
            </span>
            <h1 className="text-5xl md:text-6xl font-bold font-outfit mb-6 tracking-tight text-[#0D1B2A]">
              Dental Implants
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Regain your confidence with high-quality dental implants in
              Istanbul. Experience world-class treatment at competitive prices
              and achieve a permanent, natural smile.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* Main Content */}
      <section className="py-24 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          {/* Feature 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div>
                <span className="text-[#C9A96E] font-semibold text-sm uppercase tracking-widest mb-3 block">
                  PERMANENT SOLUTIONS
                </span>
                <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-6">
                  Permanent Solutions for a Perfect Smile
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                  We provide seamless, lasting replacements for missing teeth
                  using the world's most advanced digital dentistry technology.
                  Our specialists ensure the function and aesthetics of your
                  teeth are restored to absolute perfection, blending
                  harmoniously with your natural smile.
                </p>
                <Link
                  href="/consultation"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#C9A96E] text-white font-bold hover:bg-[#d4b97f] transition-colors"
                >
                  Book Consultation
                </Link>
              </div>
            </FadeIn>
            <FadeIn direction="left">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-black">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#C9A96E]/10 to-transparent z-10"></div>
                <Image
                  src="/hollywood_smile.png"
                  alt="Patient Smiling"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>

          {/* Feature 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="order-2 lg:order-1 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-black">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#C9A96E]/10 to-transparent z-10"></div>
                <Image
                  src="/dental_man.png"
                  alt="Digital Precision"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn direction="left">
              <div className="order-1 lg:order-2">
                <span className="text-[#C9A96E] font-semibold text-sm uppercase tracking-widest mb-3 block">
                  3D SCANNING
                </span>
                <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-6">
                  Digital Precision in Every Step
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed">
                  Utilizing state-of-the-art 3D CBCT scanning and CAD/CAM
                  software, we plan every aspect of your treatment before the
                  procedure begins. This ensures 100% accuracy, minimizes
                  recovery time, and provides exactly the results you expect
                  without any surprises.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Treatment Process */}
      <section className="py-24 bg-gray-100 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4">{pageT?.processTitle || "The Process"}</h2>
              <div className="w-24 h-1 bg-[#C9A96E] mx-auto rounded-full"></div>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pageT?.processItems?.map((step, idx) => (
              <FadeIn delay={0.1 * idx} key={idx}>
                <div className="bg-white p-8 rounded-2xl border border-gray-100 h-full hover:border-[#C9A96E]/30 transition-colors">
                  <h4 className="text-xl font-bold font-outfit mb-4 text-[#0D1B2A]">{step.title}</h4>
                  <p className="text-gray-500">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4">{pageT?.faqTitle || "Frequently Asked Questions"}</h2>
              <div className="w-24 h-1 bg-[#C9A96E] mx-auto rounded-full"></div>
            </div>
          </FadeIn>
          <FAQAccordion items={pageT?.faqs || []} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-b from-white to-[#0F2035] border-t border-gray-100">
        <FadeIn direction="up">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold font-outfit mb-6">
              Ready for Your Transformation?
            </h2>
            <p className="text-gray-500 text-lg mb-10">
              Take the first step towards your new smile. Contact our medical
              consultants today for a free evaluation.
            </p>
            <Link
              href="/consultation"
              className="inline-block px-10 py-4 rounded-full bg-white text-[#0D1B2A] text-lg font-bold hover:scale-105 transition-transform duration-300"
            >
              Get Your Free Quote
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
