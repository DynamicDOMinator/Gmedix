"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { find } from "./Sections";

// Real, public Google reviews: "[Name](profile link), date: "text"" in content/*.json.
export default function ReviewCards({ section }) {
  const reviews = (find(section, "ul") || [])
    .map((r) => r.match(/^\[(.+?)\]\((.+?)\)[,،]\s*(.+?)[:：]\s*([\s\S]+)$/))
    .filter(Boolean);

  return (
    <div className={`grid grid-cols-1 ${reviews.length === 2 ? "md:grid-cols-2 max-w-5xl mx-auto" : "md:grid-cols-3"} gap-8`}>
      {reviews.map(([, name, url, date, text], idx) => (
        <motion.div
          key={url}
          className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-[#C9A96E]/20 transition-all duration-500 relative group"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.15 }}
        >
          <Quote className="text-[#C9A96E]/20 mb-4 group-hover:text-[#C9A96E]/40 transition-colors" size={32} />
          <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">{text}</p>
          <div className="border-t border-gray-200 pt-4">
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-[#0D1B2A] font-black text-sm hover:text-[#C9A96E] transition-colors">{name}</a>
            <p className="text-gray-500 text-xs font-bold mt-1">Google · {date}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
