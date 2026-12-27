"use client";

// Renders the texts of content/*.json with the card, table, step and FAQ styles
// that the site already uses.
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "./LocaleLink";
import FadeIn from "./FadeIn";
import FAQAccordion from "./FAQAccordion";
import { useLanguage } from "./LanguageContext";

/* ---------- inline text: **bold**, *italic*, [link](url), e-mail, phone ---------- */
const INLINE = /(\*\*.+?\*\*|\[[^\]]+\]\([^)\s]+\)|\*[^*]+\*|[\w.]+@[\w.]+\.\w+|\+\d[\d ]{8,}\d)/g;

export function Rich({ text }) {
  return String(text).split(INLINE).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith("**")) return <strong key={i} className="font-bold text-[#0D1B2A]"><Rich text={part.slice(2, -2)} /></strong>;
    if (part.startsWith("[")) {
      const [, label, href] = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      const cls = "text-[#A98442] font-semibold underline decoration-[#C9A96E]/40 underline-offset-4 hover:text-[#0D1B2A] transition-colors";
      return href.startsWith("/")
        ? <Link key={i} href={href} className={cls}>{label}</Link>
        : <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>;
    }
    if (part.startsWith("*")) return <em key={i}><Rich text={part.slice(1, -1)} /></em>;
    if (part.startsWith("+")) return <a key={i} href={`tel:${part.replace(/ /g, "")}`} dir="ltr" className="whitespace-nowrap hover:text-[#C9A96E] transition-colors">{part}</a>;
    return <a key={i} href={`mailto:${part}`} dir="ltr" className="break-all hover:text-[#C9A96E] transition-colors">{part}</a>;
  });
}

/* ---------- helpers ---------- */
export const kind = (block) => Object.keys(block)[0];
export const has = (section, k) => section.blocks.some((b) => kind(b) === k);
export const find = (section, k) => section.blocks.find((b) => kind(b) === k)?.[k];
export const paragraphs = (section) => section.blocks.filter((b) => b.p).map((b) => b.p);
const isReference = (b) => b.p && /^\*[^*]+\*\s*\[.+\]\(http/.test(b.p);

// "**Title.** text" -> { title, desc }
export function splitItem(text) {
  const m = String(text).match(/^\*\*(.+?)\*\*[:.,،]?\s*([\s\S]*)$/);
  return m ? { title: m[1].replace(/[:.,،]$/, ""), desc: m[2] } : { title: "", desc: text };
}

const upper = (text) => (text.length <= 32 ? "uppercase" : "");

/* ---------- page title: long titles get the smaller sizes of the same design ---------- */
export function PageTitle({ text, className = "mb-8" }) {
  const cut = text.search(/[:：]\s/);
  const first = cut > 0 ? text.slice(0, cut) : text;
  const second = cut > 0 ? text.slice(cut + 1).trim() : "";
  const size =
    text.length <= 22 ? "text-5xl md:text-8xl uppercase"
    : text.length <= 45 ? "text-4xl md:text-6xl"
    : "text-3xl sm:text-4xl md:text-5xl lg:text-6xl";
  return (
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className={`${size} font-black font-outfit text-[#0D1B2A] tracking-tighter leading-[1.1] rtl:leading-[1.35] max-w-5xl mx-auto text-balance break-words ${className}`}
    >
      {first}{second && ": "}
      {second && <span className="text-[#0D1B2A]/45 italic">{second}</span>}
    </motion.h1>
  );
}

export function SectionTitle({ children }) {
  return (
    <div className="text-center mb-14">
      <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4 text-balance rtl:leading-snug">{children}</h2>
      <div className="w-24 h-1 bg-[#C9A96E] mx-auto rounded-full"></div>
    </div>
  );
}

/* ---------- blocks ---------- */
export function CheckList({ items, className = "space-y-4" }) {
  return (
    <ul className={className}>
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-4">
          <span className="w-6 h-6 rounded-full bg-[#C9A96E]/20 flex items-center justify-center shrink-0 mt-0.5">
            <CheckCircle2 className="text-[#C9A96E]" size={14} />
          </span>
          <span className="text-gray-600 leading-relaxed min-w-0"><Rich text={item} /></span>
        </li>
      ))}
    </ul>
  );
}

export function NumberList({ items }) {
  return (
    <ol className="space-y-4">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-4">
          <span className="w-7 h-7 rounded-full bg-[#C9A96E] flex items-center justify-center text-[#0D1B2A] font-black text-xs shrink-0">{idx + 1}</span>
          <span className="text-gray-600 leading-relaxed min-w-0"><Rich text={item} /></span>
        </li>
      ))}
    </ol>
  );
}

export function Table({ rows, card = "bg-white" }) {
  const [head, ...body] = rows;
  return (
    <div className={`${card} rounded-[2rem] border border-gray-100 overflow-x-auto`}>
      <table className="w-full text-start text-sm md:text-base">
        <thead>
          <tr className="border-b border-[#C9A96E]/30">
            {head.map((cell, i) => (
              <th key={i} scope="col" className="px-3 md:px-7 py-4 text-start text-[#A98442] max-md:hyphens-auto text-xs font-black uppercase tracking-wider">{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, r) => (
            <tr key={r} className="border-b border-gray-200/70 last:border-0">
              {row.map((cell, i) => (
                <td key={i} className={`px-3 md:px-7 py-4 align-top leading-relaxed max-md:hyphens-auto ${i === 0 ? "text-[#0D1B2A] font-bold" : "text-gray-600"}`}><Rich text={cell} /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function useButtonHref(fallback) {
  const { t } = useLanguage();
  return (label) => (/whatsapp|واتساب/i.test(label) ? t.phone.whatsapp : fallback);
}

export function TextButton({ label, href = "/consultation" }) {
  const target = useButtonHref(href)(label);
  return (
    <Link href={target} className="inline-flex items-center gap-2 text-[#0D1B2A] text-xs font-black uppercase tracking-widest hover:text-[#C9A96E] hover:gap-4 transition-all">
      {label} <ArrowRight size={14} className="text-[#C9A96E] shrink-0" />
    </Link>
  );
}

export function GoldButton({ label, href = "/consultation" }) {
  const target = useButtonHref(href)(label);
  return (
    <Link href={target} className="inline-flex items-center justify-center text-center px-8 py-3 rounded-full bg-[#C9A96E] text-white font-bold hover:bg-[#d4b97f] transition-colors">
      {label}
    </Link>
  );
}

export function Blocks({ blocks, href, small = false, card, textClass = "text-gray-500" }) {
  return (
    <div className={small ? "space-y-5" : "space-y-7"}>
      {blocks.map((b, i) => {
        const k = kind(b);
        if (k === "p") {
          return isReference(b)
            ? <p key={i} className="text-xs text-gray-400 leading-relaxed"><Rich text={b.p} /></p>
            : <p key={i} className={`${textClass} leading-relaxed ${small ? "text-sm md:text-base" : "text-lg"}`}><Rich text={b.p} /></p>;
        }
        if (k === "h3") return <h3 key={i} className="text-xl font-bold font-outfit text-[#0D1B2A]">{b.h3}</h3>;
        if (k === "ul") return <CheckList key={i} items={b.ul} />;
        if (k === "ol") return <NumberList key={i} items={b.ol} />;
        if (k === "table") return <Table key={i} rows={b.table} card={card} />;
        if (k === "faq") return <FAQAccordion key={i} items={b.faq} />;
        if (k === "img") return <Image key={i} {...b.img} alt={b.img.alt} sizes="(max-width: 1024px) 100vw, 640px" className="w-full h-auto rounded-2xl border border-gray-100 shadow-xl" />;
        if (k === "btn") return <div key={i}>{small ? <TextButton label={b.btn} href={href} /> : <GoldButton label={b.btn} href={href} />}</div>;
        return null;
      })}
    </div>
  );
}

/* ---------- step cards ---------- */
export function Steps({ items, card = "bg-white" }) {
  const cols = items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <ol className={`grid grid-cols-1 md:grid-cols-2 ${cols} gap-8`}>
      {items.map((item, idx) => {
        const { title, desc } = splitItem(item);
        return (
          <li key={idx}>
            <FadeIn delay={0.1 * (idx % 4)} className="h-full">
              <div className={`${card} p-8 rounded-2xl border border-gray-100 h-full hover:border-[#C9A96E]/30 transition-colors`}>
                <div className="w-10 h-10 rounded-full bg-[#C9A96E] flex items-center justify-center text-[#0D1B2A] font-black text-xs mb-6">{idx + 1}</div>
                {title && <h3 className="text-xl font-bold font-outfit mb-4 text-[#0D1B2A] hyphens-auto break-words">{title}</h3>}
                <p className="text-gray-500 leading-relaxed"><Rich text={desc} /></p>
              </div>
            </FadeIn>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- sections ---------- */
const textOnly = (s) => s.blocks.every((b) => b.p || b.btn) && s.blocks.map((b) => b.p || "").join("").length < 1100;

// "First visit" + list, "The first week" + list ... become cards side by side.
function splitGroups(blocks) {
  const isLabel = (b, next) => b.h3 || (b.p && /^\*\*[^*]+\*\*$/.test(b.p) && next && (next.ul || next.ol));
  const groups = [];
  const before = [];
  const after = [];
  blocks.forEach((b, i) => {
    if (isLabel(b, blocks[i + 1])) groups.push({ label: (b.h3 || b.p).replace(/\*\*/g, "").replace(/:$/, ""), blocks: [] });
    else if (!groups.length) before.push(b);
    else if (b.btn || isReference(b)) after.push(b);
    else groups.at(-1).blocks.push(b);
  });
  return groups.length >= 2 ? { before, groups, after } : null;
}

function OneSection({ s, tone, href }) {
  const gray = tone === "gray";
  const card = gray ? "bg-white" : "bg-gray-100";
  const wrap = (children, width = "max-w-7xl") => (
    <section className={`py-24 border-t border-gray-100 ${gray ? "bg-gray-100" : "bg-white"}`}>
      <div className={`${width} mx-auto px-4 sm:px-6 lg:px-8`}>{children}</div>
    </section>
  );

  if (has(s, "faq")) return wrap(<><FadeIn><SectionTitle>{s.h}</SectionTitle></FadeIn><Blocks blocks={s.blocks} href={href} /></>, "max-w-5xl");

  const split = splitGroups(s.blocks);
  if (split) {
    return wrap(
      <>
        <FadeIn><SectionTitle>{s.h}</SectionTitle></FadeIn>
        {split.before.length > 0 && <div className="max-w-3xl mx-auto mb-12"><Blocks blocks={split.before} /></div>}
        <div className={`grid grid-cols-1 ${split.groups.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"} gap-8`}>
          {split.groups.map((g, i) => (
            <FadeIn key={i} delay={0.1 * i} className="h-full">
              <div className={`${card} rounded-[2.5rem] p-8 md:p-10 border border-gray-100 h-full hover:border-[#C9A96E]/30 transition-all`}>
                <h3 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-6 tracking-tight">{g.label}</h3>
                <Blocks blocks={g.blocks} small card={gray ? "bg-gray-100" : "bg-white"} />
              </div>
            </FadeIn>
          ))}
        </div>
        {split.after.length > 0 && <div className="mt-12 text-center"><Blocks blocks={split.after} href={href} /></div>}
      </>
    );
  }

  const ol = find(s, "ol");
  if (ol && ol.length >= 3) {
    const at = s.blocks.findIndex((b) => b.ol);
    const before = s.blocks.slice(0, at);
    const after = s.blocks.slice(at + 1);
    return wrap(
      <>
        <FadeIn><SectionTitle>{s.h}</SectionTitle></FadeIn>
        {before.length > 0 && <div className="max-w-3xl mx-auto text-center mb-12"><Blocks blocks={before} /></div>}
        <Steps items={ol} card={card} />
        {after.length > 0 && <div className="max-w-3xl mx-auto text-center mt-12"><Blocks blocks={after} href={href} /></div>}
      </>
    );
  }

  const table = find(s, "table");
  if (table && table[0].length > 2) {
    return wrap(
      <>
        <FadeIn><SectionTitle>{s.h}</SectionTitle></FadeIn>
        <FadeIn><Blocks blocks={s.blocks} href={href} card={card} /></FadeIn>
      </>,
      "max-w-5xl"
    );
  }

  // Heading and text on one side, list or table on the other.
  const lists = s.blocks.filter((b) => b.ul || b.ol || b.table);
  const rest = s.blocks.filter((b) => !lists.includes(b));
  if (lists.length) {
    return wrap(
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <FadeIn direction="left">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold font-outfit text-[#0D1B2A] text-balance rtl:leading-snug">{s.h}</h2>
            <Blocks blocks={rest} href={href} />
          </div>
        </FadeIn>
        <FadeIn direction="right">
          <div className="space-y-6">
            {lists.map((b, i) => b.table
              ? <Table key={i} rows={b.table} card={card} />
              : <div key={i} className={`${card} rounded-[2.5rem] p-8 md:p-10 border border-gray-100`}><Blocks blocks={[b]} small /></div>)}
          </div>
        </FadeIn>
      </div>
    );
  }

  return wrap(
    <FadeIn>
      <div className="text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold font-outfit text-[#0D1B2A] text-balance rtl:leading-snug">{s.h}</h2>
        <Blocks blocks={s.blocks} href={href} />
      </div>
    </FadeIn>,
    "max-w-4xl"
  );
}

function CardGroup({ items, tone, href }) {
  const gray = tone === "gray";
  return (
    <section className={`py-24 border-t border-gray-100 ${gray ? "bg-gray-100" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {items.map((s, i) => (
          <FadeIn key={i} delay={0.1 * (i % 2)} className={`h-full ${items.length % 2 && i === items.length - 1 ? "lg:col-span-2" : ""}`}>
            <div className={`${gray ? "bg-white" : "bg-gray-100"} rounded-[2.5rem] p-8 md:p-10 border border-gray-100 h-full hover:border-[#C9A96E]/30 transition-all`}>
              <h2 className="text-2xl font-black font-outfit text-[#0D1B2A] mb-6 tracking-tight text-balance rtl:leading-snug">{s.h}</h2>
              <Blocks blocks={s.blocks} small href={href} />
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// start: background of the first section, so that it differs from the one above it.
export default function Sections({ items, start = "white", href = "/consultation" }) {
  const groups = [];
  for (const s of items) {
    const last = groups.at(-1);
    if (textOnly(s) && last?.cards) last.items.push(s);
    else groups.push({ cards: textOnly(s), items: [s] });
  }
  return groups.map((g, i) => {
    const tone = (i % 2 === 0) === (start === "white") ? "white" : "gray";
    return g.cards && g.items.length > 1
      ? <CardGroup key={i} items={g.items} tone={tone} href={href} />
      : <OneSection key={i} s={g.items[0]} tone={tone} href={href} />;
  });
}

/* ---------- closing text of a page ---------- */
export function closing(section) {
  return {
    title: section.h,
    text: section.blocks.filter((b) => b.p && !isReference(b)).map((b) => b.p),
    button: find(section, "btn"),
    refs: section.blocks.filter(isReference).map((b) => b.p),
  };
}

export function References({ refs }) {
  if (!refs?.length) return null;
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-center text-xs text-gray-400 leading-relaxed">
      {refs.map((r, i) => <p key={i}><Rich text={r} /></p>)}
    </div>
  );
}

export { upper };
