"use client";

import Image from "next/image";
import Link from "./LocaleLink";
import { useLanguage } from "./LanguageContext";
import FadeIn from "./FadeIn";
import Sections, { Blocks, PageTitle, References, closing, has } from "./Sections";

// One template for the veneers and the crowns pages.
export default function TreatmentPage({ c, images }) {
  const { t } = useLanguage();
  const end = closing(c.sections.at(-1));
  const first = c.sections[0];
  // The second picture goes next to the first section that is plain text or a list.
  const second = c.sections.slice(1, -1).find((s) => !has(s, "table") && !has(s, "ol") && !has(s, "faq"));
  const rest = c.sections.slice(1, -1).filter((s) => s !== second);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[max(60vh,500px)] pt-28 pb-10 flex items-center justify-center">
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
              {c.name}
            </span>
            <PageTitle text={c.h1} className="mb-6" />
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              {c.lead[0].p}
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
                <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-6">
                  {first.h}
                </h2>
                <Blocks blocks={first.blocks} />
              </div>
            </FadeIn>
            <FadeIn direction="left">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-black">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#C9A96E]/10 to-transparent z-10"></div>
                <Image
                  src={images[0]}
                  alt={first.h}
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
                  src={images[1]}
                  alt={second.h}
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn direction="left">
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-6">
                  {second.h}
                </h2>
                <Blocks blocks={second.blocks} />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <Sections items={rest} start="gray" />

      {/* CTA */}
      <section className="py-24 bg-gradient-to-b from-white to-[#0F2035] border-t border-gray-100">
        <FadeIn direction="up">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold font-outfit mb-6">
              {end.title}
            </h2>
            <p className="text-[#0D1B2A] text-lg mb-10">
              {end.text.join(" ")}
            </p>
            <Link
              href="/consultation"
              className="inline-block px-10 py-4 rounded-full bg-white text-[#0D1B2A] text-lg font-bold hover:scale-105 transition-transform duration-300"
            >
              {end.button || t.nav.book}
            </Link>
          </div>
        </FadeIn>
      </section>
      <References refs={end.refs} />
    </div>
  );
}
