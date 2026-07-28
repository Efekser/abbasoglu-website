"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const team = [
  {
    name: "Ahmet Duran",
    title: "Kurucu / Genel Müdür",
    image: "/images/about/ekip-1.jpg",
  },
  {
    name: "Cem Yılmaz",
    title: "Baş Mimar",
    image: "/images/about/ekip-2.jpg",
  },
  {
    name: "Mehmet Kaya",
    title: "İnşaat Mühendisi",
    image: "/images/about/ekip-3.jpg",
  },
  {
    name: "Hasan Demir",
    title: "Proje Yöneticisi",
    image: "/images/about/ekip-4.jpg",
  },
];

export default function TeamSection() {
  return (
    <section className="bg-offwhite px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
            Kadromuz
          </p>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">
            Ekibimiz
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              className="rounded-lg bg-white p-6 text-center shadow-sm transition-transform hover:-translate-y-1"
            >
              <div className="relative mx-auto mb-4 h-32 w-32 overflow-hidden rounded-full">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-navy">
                {member.name}
              </h3>
              <p className="text-sm text-gold">{member.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}