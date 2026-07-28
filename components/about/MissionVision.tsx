"use client";

import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

const items = [
  {
    icon: Target,
    title: "Misyonumuz",
    description:
      "Mühendislik ve mimarlık alanında yenilikçi, güvenilir ve sürdürülebilir çözümler üreterek müşterilerimizin projelerini en yüksek kalite standardında hayata geçirmek.",
  },
  {
    icon: Eye,
    title: "Vizyonumuz",
    description:
      "Sektörde referans gösterilen, teknolojiyi ve tasarımı bir araya getiren, bölgesinde öncü bir mühendislik ve mimarlık firması olmak.",
  },
];

export default function MissionVision() {
  return (
    <section className="bg-offwhite px-6 py-20">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2">
        {items.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rounded-lg bg-white p-8 shadow-sm"
          >
            <item.icon size={36} className="mb-4 text-gold" strokeWidth={1.5} />
            <h3 className="mb-3 text-xl font-semibold text-navy">
              {item.title}
            </h3>
            <p className="text-base leading-relaxed text-gray-600">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}