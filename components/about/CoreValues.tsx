"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Gem, Lightbulb, HeartHandshake } from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Güven",
    description:
      "Şeffaflık ve dürüstlükle, her adımda müşterilerimizin güvenini kazanıyoruz.",
  },
  {
    icon: Gem,
    title: "Kalite",
    description:
      "Her projede en yüksek işçilik ve malzeme standartlarını benimsiyoruz.",
  },
  {
    icon: Lightbulb,
    title: "Yenilikçilik",
    description:
      "Güncel teknoloji ve yaratıcı çözümlerle sektörde fark yaratıyoruz.",
  },
  {
    icon: HeartHandshake,
    title: "Müşteri Odaklılık",
    description:
      "Müşterilerimizin ihtiyaçlarını dinleyip, onlara özel çözümler sunuyoruz.",
  },
];

export default function CoreValues() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
            İlkelerimiz
          </p>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">
            Değerlerimiz
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-offwhite">
                <value.icon size={28} className="text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-navy">
                {value.title}
              </h3>
              <p className="text-sm text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}